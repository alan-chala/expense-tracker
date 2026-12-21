import type { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type StatCardProps = {
  label: string;
  value: string;
  detail: string;
  progress?: number;
  action?: ReactNode;
};

export const StatCard = ({
  label,
  value,
  detail,
  progress,
  action,
}: StatCardProps) => (
  <Card className="gap-2 rounded-xl py-4">
    <CardHeader className="flex-row items-center justify-between px-4 pb-0">
      <CardTitle className="font-sans text-xs font-normal text-muted-foreground">
        {label}
      </CardTitle>
      {action}
    </CardHeader>
    <CardContent className="space-y-1 px-4 font-sans">
      <p className="truncate font-mono text-2xl font-semibold tracking-tight sm:text-[1.7rem]">
        {value}
      </p>
      {progress !== undefined && (
        <div
          role="progressbar"
          aria-label="Monthly budget used"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
          aria-valuetext={`${Math.round(progress)}% of monthly budget`}
          className="h-1.5 overflow-hidden rounded-full bg-muted"
        >
          <div
            className="h-full rounded-full bg-primary transition-[width]"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
      <p className="text-[11px] leading-4 text-muted-foreground">{detail}</p>
    </CardContent>
  </Card>
);
