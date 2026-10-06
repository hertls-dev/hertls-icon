import Ajv2020 from "ajv/dist/2020.js";
import { toPascalCase } from "./svg.mjs";

/**
 * Metadata-level catalog checks (no SVG I/O), shared by validate-icons and the
 * playground's dev catalog API so both reject the same things.
 */
export function checkCatalog(catalog, schema) {
  const errors = [];

  const validate = new Ajv2020({ allErrors: true }).compile(schema);
  if (!validate(catalog)) {
    for (const err of validate.errors) errors.push(`catalog${err.instancePath}: ${err.message}`);
  }

  const categories = catalog.categories ?? {};
  const icons = catalog.icons ?? {};
  const pascalOwners = new Map();
  const componentFileOwners = new Map();
  const claim = (exportName, owner) => {
    if (pascalOwners.has(exportName)) {
      errors.push(`${owner}: export ${exportName} collides with ${pascalOwners.get(exportName)}`);
    }
    pascalOwners.set(exportName, owner);
  };
  for (const [id, meta] of Object.entries(categories)) {
    if (meta.parent === undefined) continue;
    if (!Object.hasOwn(categories, meta.parent)) errors.push(`category ${id}: unknown parent "${meta.parent}"`);
    else if (categories[meta.parent].parent !== undefined) {
      errors.push(`category ${id}: parent "${meta.parent}" is itself a section (only one level is allowed)`);
    }
  }
  const aliasOwners = new Map();
  for (const [name, meta] of Object.entries(icons)) {
    if (meta.name !== name) errors.push(`${name}: catalog name must match key`);
    if (meta.pascalName !== toPascalCase(name)) {
      errors.push(`${name}: pascalName should be ${toPascalCase(name)}, got ${meta.pascalName}`);
    }
    // Components are written to <PascalName>.tsx next to index.ts; macOS/Windows disks are case-insensitive.
    const componentFile = meta.pascalName.toLowerCase();
    const previousComponent = componentFileOwners.get(componentFile);
    if (previousComponent && previousComponent.pascalName !== meta.pascalName) {
      errors.push(
        `${name}: component file ${meta.pascalName}.tsx collides case-insensitively with ${previousComponent.pascalName}.tsx from ${previousComponent.name}`,
      );
    } else if (!previousComponent) {
      componentFileOwners.set(componentFile, { name, pascalName: meta.pascalName });
    }
    if (meta.pascalName.toLowerCase() === "index") errors.push(`${name}: "${name}" is reserved (clashes with index.ts)`);
    // Every icon is exported as both <Name> and <Name>Icon; neither may be taken twice.
    for (const exportName of [meta.pascalName, `${meta.pascalName}Icon`]) claim(exportName, name);

    for (const id of meta.categories ?? []) {
      if (!Object.hasOwn(categories, id)) {
        errors.push(`${name}: unknown category "${id}" (declare it in catalog.categories)`);
      }
    }
  }

  // Aliases are exported too (<Alias> and <Alias>Icon), so they share the same namespace.
  for (const [name, meta] of Object.entries(icons)) {
    for (const alias of meta.aliases ?? []) {
      if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(alias)) errors.push(`${name}: alias "${alias}" must be kebab-case starting with a letter`);
      if (Object.hasOwn(icons, alias)) errors.push(`${name}: alias "${alias}" is already an icon name`);
      if (aliasOwners.has(alias)) errors.push(`${name}: alias "${alias}" is also an alias of ${aliasOwners.get(alias)}`);
      aliasOwners.set(alias, name);
      const pascal = toPascalCase(alias);
      for (const exportName of [pascal, `${pascal}Icon`]) claim(exportName, `${name} (alias ${alias})`);
    }
  }

  return errors;
}
