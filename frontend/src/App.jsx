import { useEffect, useState } from "react"
import heroImg from "./assets/hero.png"

const isMobile = window.innerWidth <= 768

export default function App() {
  const [matches, setMatches] = useState([])

  useEffect(() => {
    fetch("http://127.0.0.1:8000/analyze")
      .then((res) => res.json())
      .then((data) => {
        setMatches(data)
      })
      .catch((err) => {
        console.log(err)
      })
  }, [])

  return (
    <div
      style={{
        minHeight: "100vh",
        background: `
          linear-gradient(rgba(0,0,0,0.88), rgba(0,0,0,0.94)),
          url(${heroImg})
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "white",
        fontFamily: "Arial",
        padding: isMobile ? "16px" : "40px",
        overflowX: "hidden",
      }}
    >
      {/* CONTAINER */}
      <div
        style={{
          maxWidth: isMobile ? "100%" : "1400px",
          margin: "0 auto",
        }}
      >
        {/* HEADER */}
        <div
          style={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            justifyContent: "space-between",
            alignItems: isMobile ? "flex-start" : "center",
            gap: "24px",
            marginBottom: "40px",
          }}
        >
          {/* LEFT */}
          <div>
            <p
              style={{
                color: "#00ff88",
                letterSpacing: "5px",
                fontWeight: "bold",
                fontSize: "12px",
                marginBottom: "10px",
              }}
            >
              AI SPORTS BETTING
            </p>

            <h1
              style={{
                fontSize: isMobile ? "54px" : "92px",
                margin: 0,
                fontWeight: "900",
                lineHeight: 1,
              }}
            >
              Sharpix
            </h1>

            <p
              style={{
                color: "#ddd",
                fontSize: isMobile ? "18px" : "24px",
                marginTop: "18px",
                lineHeight: 1.5,
              }}
            >
              Chytrá data. Reálná výhoda.
              <span
                style={{
                  color: "#00ff88",
                  fontWeight: "bold",
                }}
              >
                {" "}
                Dlouhodobý zisk.
              </span>
            </p>
          </div>

          {/* EDGE BOX */}
          <div
            style={{
              background: "rgba(0,0,0,0.6)",
              border: "1px solid rgba(0,255,120,0.2)",
              borderRadius: "24px",
              padding: isMobile ? "24px" : "30px 40px",
              backdropFilter: "blur(12px)",
              textAlign: "center",
              width: isMobile ? "100%" : "240px",
              boxShadow: "0 0 30px rgba(0,255,120,0.08)",
            }}
          >
            <div
              style={{
                color: "#aaa",
                marginBottom: "10px",
                fontSize: "14px",
              }}
            >
              Nejlepší edge dne
            </div>

            <div
              style={{
                color: "#00ff88",
                fontSize: isMobile ? "52px" : "64px",
                fontWeight: "bold",
              }}
            >
              +14%
            </div>
          </div>
        </div>

        {/* FILTER BAR */}
        <div
          style={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            gap: "16px",
            background: "rgba(0,0,0,0.5)",
            border: "1px solid rgba(0,255,120,0.15)",
            padding: isMobile ? "16px" : "20px",
            borderRadius: "26px",
            backdropFilter: "blur(12px)",
            marginBottom: "50px",
          }}
        >
          <select style={inputStyle}>
            <option>Dnes</option>
          </select>

          <select style={inputStyle}>
            <option>ATP</option>
          </select>

          <input
            placeholder="Kurz od"
            style={inputStyle}
          />

          <input
            placeholder="Kurz do"
            style={inputStyle}
          />

          <button style={buttonStyle}>
            Najít zápasy
          </button>
        </div>

        {/* MATCHES */}
        <div
          style={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            gap: "30px",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            paddingBottom: "80px",
          }}
        >
          {matches.map((match, index) => (
            <div
              key={index}
              style={{
                width: isMobile ? "100%" : "360px",
                background: "rgba(0,0,0,0.76)",
                border: "1px solid rgba(0,255,120,0.2)",
                borderRadius: "30px",
                padding: isMobile ? "22px" : "28px",
                backdropFilter: "blur(12px)",
                boxShadow: "0 0 40px rgba(0,255,120,0.06)",
                transition: "0.3s",
              }}
            >
              {/* TOP */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "40px",
                }}
              >
                <div
                  style={{
                    background: "rgba(0,255,120,0.15)",
                    color: "#00ff88",
                    padding: "8px 14px",
                    borderRadius: "14px",
                    fontWeight: "bold",
                    fontSize: "12px",
                  }}
                >
                  {match.tag}
                </div>

                <div
                  style={{
                    color: "#aaa",
                    fontSize: "13px",
                  }}
                >
                  {match.tournament}
                </div>
              </div>

              {/* PLAYERS */}
              <div
                style={{
                  textAlign: "center",
                  marginBottom: "40px",
                }}
              >
                <h2
                  style={{
                    fontSize: isMobile ? "24px" : "32px",
                    marginBottom: "12px",
                    fontWeight: "800",
                    lineHeight: 1.3,
                  }}
                >
                  {match.match.split(" vs ")[0]}
                </h2>

                <div
                  style={{
                    color: "#00ff88",
                    fontWeight: "bold",
                    marginBottom: "12px",
                    fontSize: "22px",
                  }}
                >
                  VS
                </div>

                <h2
                  style={{
                    fontSize: isMobile ? "24px" : "32px",
                    fontWeight: "800",
                    lineHeight: 1.3,
                  }}
                >
                  {match.match.split(" vs ")[1]}
                </h2>
              </div>

              {/* STATS */}
              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  marginBottom: "28px",
                }}
              >
                <div style={statBox}>
                  <div style={statLabel}>SAFE</div>

                  <div style={statValue}>
                    {match.safe_score}
                  </div>
                </div>

                <div style={statBox}>
                  <div style={statLabel}>EDGE</div>

                  <div
                    style={{
                      ...statValue,
                      color: "#00ff88",
                    }}
                  >
                    {match.edge}
                  </div>
                </div>

                <div style={statBox}>
                  <div style={statLabel}>SURFACE</div>

                  <div
                    style={{
                      ...statValue,
                      fontSize: isMobile ? "20px" : "24px",
                    }}
                  >
                    {match.surface}
                  </div>
                </div>
              </div>

              {/* BUTTON */}
              <button style={buttonFull}>
                Otevřít AI analýzu
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const inputStyle = {
  flex: 1,
  minWidth: "160px",
  background: "rgba(0,0,0,0.65)",
  border: "1px solid rgba(0,255,120,0.15)",
  color: "white",
  padding: "18px",
  borderRadius: "18px",
  fontSize: "16px",
  outline: "none",
}

const buttonStyle = {
  background: "#00e05a",
  border: "none",
  color: "black",
  fontWeight: "bold",
  padding: "18px 30px",
  borderRadius: "18px",
  cursor: "pointer",
  fontSize: "16px",
}

const buttonFull = {
  width: "100%",
  background: "#00e05a",
  border: "none",
  color: "black",
  fontWeight: "bold",
  padding: "18px",
  borderRadius: "18px",
  cursor: "pointer",
  fontSize: "16px",
}

const statBox = {
  flex: 1,
  background: "rgba(0,0,0,0.72)",
  borderRadius: "18px",
  padding: "18px",
  textAlign: "center",
}

const statLabel = {
  color: "#888",
  marginBottom: "10px",
  fontSize: "11px",
}

const statValue = {
  fontSize: "24px",
  fontWeight: "bold",
}