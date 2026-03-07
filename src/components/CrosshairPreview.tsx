export default function CrosshairPreview({
  size,
  gap,
  thickness,
  alpha,
  color
}: {
  size: number;
  gap: number;
  thickness: number;
  alpha: number;
  color: string;
}) {
  const lineStyle = {
    background: color,
    opacity: alpha,
    position: "absolute" as const
  };

  return (
    <div className="crosshair-preview">
      <div style={{ position: "relative", width: 80, height: 80 }}>
        <div
          style={{
            ...lineStyle,
            width: thickness,
            height: size,
            left: 40 - thickness / 2,
            top: 40 - size - gap / 2
          }}
        />
        <div
          style={{
            ...lineStyle,
            width: thickness,
            height: size,
            left: 40 - thickness / 2,
            top: 40 + gap / 2
          }}
        />
        <div
          style={{
            ...lineStyle,
            width: size,
            height: thickness,
            left: 40 + gap / 2,
            top: 40 - thickness / 2
          }}
        />
        <div
          style={{
            ...lineStyle,
            width: size,
            height: thickness,
            left: 40 - size - gap / 2,
            top: 40 - thickness / 2
          }}
        />
      </div>
    </div>
  );
}
