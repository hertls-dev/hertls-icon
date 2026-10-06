import { useEffect, useRef, useState } from "react";
import { Menu } from "@base-ui/react/menu";
import { CaretUpIcon, CheckIcon, CopyIcon, DownloadSimpleIcon } from "@phosphor-icons/react";
import type { IconProps } from "@hertls/icons-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import type { IconEntry } from "@/lib/icons";
import { downloadBlob, exportSvg, svgDataUrl, svgToPng } from "@/lib/icon-export";

type ExportAction = { id: string; label: string; download?: boolean; run: () => void | Promise<void> };

function SplitAction({ actions }: { actions: ExportAction[] }) {
  const { t } = useI18n();
  const [selected, setSelected] = useState(actions[0].id);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<"copied" | "downloaded" | "error" | null>(null);
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timeout.current), []);
  const action = actions.find((item) => item.id === selected) ?? actions[0];

  async function run(next: ExportAction) {
    if (busy) return;
    setSelected(next.id);
    setBusy(true);
    setFeedback(null);
    clearTimeout(timeout.current);
    try {
      await next.run();
      setFeedback(next.download ? "downloaded" : "copied");
    } catch {
      setFeedback("error");
    } finally {
      setBusy(false);
      timeout.current = setTimeout(() => setFeedback(null), 2000);
    }
  }

  return (
    <div className="min-w-0 flex-1">
      <div className="flex">
        <Button variant="outline" size="sm" className="min-w-0 flex-1 rounded-r-none" disabled={busy} onClick={() => void run(action)}>
          {feedback && feedback !== "error" ? <CheckIcon /> : action.download ? <DownloadSimpleIcon /> : <CopyIcon />}
          <span className="truncate">{busy ? t("detail.exporting") : feedback && feedback !== "error" ? t(`detail.${feedback}`) : action.label}</span>
        </Button>
        <Menu.Root>
          <Menu.Trigger
            disabled={busy}
            aria-label={t("detail.moreOptions", { action: action.label })}
            render={<Button variant="outline" size="icon-sm" className="-ml-px rounded-l-none" />}
          >
            <CaretUpIcon />
          </Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner side="top" align="end" sideOffset={8} className="z-50">
              <Menu.Popup className="min-w-52 rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-none">
                {actions.map((option) => (
                  <Menu.Item key={option.id} onClick={() => void run(option)} className="flex cursor-default items-center gap-2 rounded-md px-3 py-2 text-sm outline-none data-highlighted:bg-accent data-highlighted:text-accent-foreground">
                    {option.download ? <DownloadSimpleIcon className="size-4" /> : <CopyIcon className="size-4" />}
                    <span className="flex-1">{option.label}</span>
                    {option.id === action.id && <CheckIcon className="size-4" />}
                  </Menu.Item>
                ))}
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </div>
      <span className="sr-only" role="status">{feedback && feedback !== "error" ? t(`detail.${feedback}`) : ""}</span>
      {feedback === "error" && <p role="alert" className="mt-2 text-xs text-destructive">{t("detail.exportError")}</p>}
    </div>
  );
}

export function IconExportActions({ icon, iconProps, snippet }: { icon: IconEntry; iconProps: IconProps & { size: number }; snippet: string }) {
  const { t } = useI18n();
  const svg = () => exportSvg(icon, iconProps);
  const filename = icon.brand?.name ?? `${icon.name}-${iconProps.weight}`;
  return (
    <div className="flex w-full gap-2">
      <SplitAction actions={[
        { id: "svg", label: t("detail.copySvg"), run: () => navigator.clipboard.writeText(svg()) },
        { id: "url", label: t("detail.copyDataUrl"), run: () => navigator.clipboard.writeText(svgDataUrl(svg())) },
        { id: "download-svg", label: t("detail.downloadSvg"), download: true, run: () => downloadBlob(new Blob([svg()], { type: "image/svg+xml" }), `${filename}.svg`) },
        { id: "download-png", label: t("detail.downloadPng"), download: true, run: async () => downloadBlob(await svgToPng(svg(), iconProps.size), `${filename}.png`) },
      ]} />
      <SplitAction actions={[
        { id: "jsx", label: t("detail.copyJsx"), run: () => navigator.clipboard.writeText(snippet) },
        { id: "name", label: t("detail.copyComponentName"), run: () => navigator.clipboard.writeText(icon.brand ? "BrandIcon" : icon.pascalName) },
      ]} />
    </div>
  );
}
