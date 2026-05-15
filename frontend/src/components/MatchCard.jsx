export default function MatchCard({
  hrac1,
  hrac2,
  score,
  edge,
  kurz,
  typ
}) {
  return (
    <div
      style={{
        background: "rgba(0,0,0,0.55)",
        border: "1px solid rgba(80,255,120,0.12)",
        borderRadius: "32px",
        padding: "30px",
        backdropFilter: "blur(12px)",
        boxShadow: "0 10px 40px rgba(0,0,0,0.5)"
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "25px"
        }}
      >
        <div
          style={{
            background: "rgba(34,197,94,0.15)",
            color: "#22c55e",
            padding: "10px 16px",
            borderRadius: "999px",
            fontWeight: "bold",
            fontSize: "14px"
          }}
        >
          {typ}
        </div>

        <div style={{ color: "white" }}>ATP Řím</div>
      </div>

      <h2
        style={{
          fontSize: "32px",
          marginBottom: "30px",
          lineHeight: "1.4",
          color: "white"
        }}
      >
        {hrac1}

        <br />

        <span
          style={{
            color: "#22c55e",
            fontSize: "20px"
          }}
        >
          vs
        </span>

        <br />

        {hrac2}
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "12px",
          marginBottom: "30px"
        }}
      >
        <div style={statCard}>
          <div style={statLabel}>SAFE</div>
          <div style={statValue}>{score}</div>
        </div>

        <div style={statCard}>
          <div style={statLabel}>EDGE</div>

          <div
            style={{
              ...statValue,
              color: "#22c55e"
            }}
          >
            {edge}
          </div>
        </div>

        <div style={statCard}>
          <div style={statLabel}>KURZ</div>
          <div style={statValue}>{kurz}</div>
        </div>
      </div>

      <button
        style={{
          width: "100%",
          background: "linear-gradient(135deg,#22c55e,#16a34a)",
          color: "black",
          border: "none",
          padding: "16px",
          borderRadius: "18px",
          fontWeight: "bold",
          fontSize: "15px",
          cursor: "pointer"
        }}
      >
        Otevřít AI analýzu
      </button>
    </div>
  )
}

const statCard = {
  background: "rgba(0,0,0,0.45)",
  borderRadius: "20px",
  padding: "18px",
  textAlign: "center",
  border: "1px solid rgba(80,255,120,0.08)"
}

const statLabel = {
  color: "#9ca3af",
  fontSize: "12px",
  marginBottom: "10px"
}

const statValue = {
  fontSize: "24px",
  fontWeight: "bold",
  color: "white"
}