import { useState } from "react";

export default function TravelOnboarding() {
  const [screen, setScreen] = useState("onboarding");

  if (screen === "main") {
    return (
      <div style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #7e8f96 0%, #3e4b4f 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Segoe UI', sans-serif",
        padding: "2rem"
      }}>
        <div style={{
          background: "white",
          borderRadius: "20px",
          padding: "2.5rem",
          textAlign: "center",
          boxShadow: "0 10px 40px rgba(0,0,0,0.12)",
          maxWidth: "340px",
          width: "100%"
        }}>
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✈️</div>
          <h2 style={{ color: "#5b3a8c", margin: "0 0 0.75rem", fontSize: "1.4rem" }}>
            Welcome Aboard!
          </h2>
          <p style={{ color: "#666", lineHeight: 1.6, marginBottom: "1.5rem" }}>
            Your travel adventure begins now. Explore destinations around the world.
          </p>
          <button
            onClick={() => setScreen("onboarding")}
            style={{
              background: "#5b3a8c",
              color: "white",
              border: "none",
              borderRadius: "10px",
              padding: "0.75rem 2rem",
              fontSize: "1rem",
              cursor: "pointer",
              fontWeight: 600
            }}
          >
            Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f0f4f7",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Segoe UI', Tahoma, Geneva, sans-serif",
      padding: "1rem"
    }}>
      <div style={{
        width: "100%",
        maxWidth: "380px",
        background: "white",
        borderRadius: "24px",
        overflow: "hidden",
        boxShadow: "0 8px 30px rgba(0,0,0,0.12)"
      }}>

        <div style={{
          background: "linear-gradient(160deg, #b5c4d3 0%, #9eb8c6 100%)",
          padding: "1rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "300px"
        }}>
          <img
            src="/globe.jpg"
            alt="travel"
            style={{
              width: "200%",
              maxWidth: "350px",
              objectFit: "contain"
            }}
          />
        </div>

        <div style={{
          background: "#cbe3fa",
          padding: "2rem 1.75rem 2rem"
        }}>
          <h2 style={{
            color: "#4a2a7a",
            fontSize: "1.45rem",
            fontWeight: 700,
            margin: "0 0 0.75rem",
            lineHeight: 1.3
          }}>
            Begin Your Journey to New Destination
          </h2>
          <p style={{
            color: "#666",
            fontSize: "0.95rem",
            lineHeight: 1.6,
            margin: "0 0 2rem"
          }}>
            Get ready for a simple, stress free travel experience
          </p>

          <div style={{ display: "flex", gap: "1rem" }}>
            <button
              onClick={() => alert("Maybe later!")}
              style={{
                flex: 1,
                padding: "0.85rem",
                background: "#7a5aa0",
                color: "white",
                border: "none",
                borderRadius: "10px",
                fontSize: "0.95rem",
                fontWeight: 600,
                cursor: "pointer"
              }}
            >
              Maybe Later
            </button>
            <button
              onClick={() => setScreen("main")}
              style={{
                flex: 1,
                padding: "0.85rem",
                background: "#2c5f7a",
                color: "white",
                border: "none",
                borderRadius: "10px",
                fontSize: "0.95rem",
                fontWeight: 600,
                cursor: "pointer"
              }}
            >
              Get Start
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}