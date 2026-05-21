'use client';

interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  borderRadius?: string | number;
  className?: string;
}

export function Skeleton({ width = '100%', height = 16, borderRadius = 8, className = '' }: SkeletonProps) {
  return (
    <div
      className={`skeleton ${className}`}
      style={{ width, height, borderRadius }}
    />
  );
}

export function ResumeCardSkeleton() {
  return (
    <div className="card" style={{ overflow: 'hidden' }}>
      <div className="skeleton" style={{ height: 6 }} />
      <div style={{ padding: '20px 20px 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
          <Skeleton width={40} height={40} borderRadius={10} />
          <Skeleton width={80} height={24} borderRadius={99} />
        </div>
        <Skeleton width="70%" height={20} borderRadius={6} />
        <div style={{ marginTop: 8, marginBottom: 16 }}>
          <Skeleton width="40%" height={14} borderRadius={6} />
        </div>
        <Skeleton width="100%" height={8} borderRadius={99} />
        <div style={{ marginTop: 4, marginBottom: 16 }}>
          <Skeleton width="30%" height={12} borderRadius={6} />
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Skeleton width="60%" height={36} borderRadius={8} />
          <Skeleton width={36} height={36} borderRadius={8} />
          <Skeleton width={36} height={36} borderRadius={8} />
        </div>
      </div>
    </div>
  );
}

export function FormSkeleton() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {[1, 2, 3, 4].map(i => (
        <div key={i}>
          <Skeleton width={120} height={14} borderRadius={6} />
          <div style={{ marginTop: 6 }}>
            <Skeleton width="100%" height={42} borderRadius={8} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <div className="grid-auto">
      {[1, 2, 3].map(i => <ResumeCardSkeleton key={i} />)}
    </div>
  );
}
