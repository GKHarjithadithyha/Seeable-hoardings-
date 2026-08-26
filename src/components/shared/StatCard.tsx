interface PainCardProps {
  variant: "pain";
  index: string;
  title: string;
  description: string;
}

interface KpiCardProps {
  variant: "kpi";
  value: string;
  label: string;
}

type StatCardProps = PainCardProps | KpiCardProps;

export default function StatCard(props: StatCardProps) {
  if (props.variant === "kpi") {
    return (
      <div className="flex flex-col gap-2 border-t border-hairline pt-6 text-center">
        <p className="font-display text-4xl text-gold md:text-5xl">{props.value}</p>
        <p className="text-xs uppercase tracking-[0.12em] text-gray">{props.label}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 border-t border-hairline pt-6">
      <p className="text-sm font-semibold tracking-[0.04em] text-gold">{props.index}</p>
      <p className="text-lg font-bold text-white">{props.title}</p>
      <p className="text-sm text-gray">{props.description}</p>
    </div>
  );
}
