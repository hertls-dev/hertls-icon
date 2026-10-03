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
  const pascalOwners = new Map();
  for (const [name, meta] of Object.entries(catalog.icons ?? {})) {
    if (meta.name !== name) errors.push(`${name}: catalog name must match key`);
    if (meta.pascalName !== toPascalCase(name)) {
      errors.push(`${name}: pascalName should be ${toPascalCase(name)}, got ${meta.pascalName}`);
    }
    // Every icon is exported as both <Name> and <Name>Icon; neither may be taken twice.
    for (const exportName of [meta.pascalName, `${meta.pascalName}Icon`]) {
      if (pascalOwners.has(exportName)) {
        errors.push(`${name}: export ${exportName} collides with ${pascalOwners.get(exportName)}`);
      }
      pascalOwners.set(exportName, name);
    }

    for (const id of meta.categories ?? []) {
      if (!Object.hasOwn(categories, id)) {
        errors.push(`${name}: unknown category "${id}" (declare it in catalog.categories)`);
      }
    }
  }

  return errors;
}
