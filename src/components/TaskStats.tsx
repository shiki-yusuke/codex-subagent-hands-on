type TaskStatsProps = {
  totalCount: number;
  displayedCount: number;
};

export function TaskStats({ totalCount, displayedCount }: TaskStatsProps) {
  return (
    <section className="panel stats">
      <div>
        <strong>表示中</strong>
        <p>{displayedCount} 件</p>
      </div>
      <div>
        <strong>総件数</strong>
        <p>{totalCount} 件</p>
      </div>
    </section>
  );
}
