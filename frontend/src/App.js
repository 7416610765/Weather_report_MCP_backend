import React, { useState, useMemo } from "react";
import { allTimezones } from "./timezoneData";

const API_BASE = "http://localhost:5000";

export default function App() {
  const [city, setCity] = useState("Hyderabad");
  const [countryCode, setCountryCode] = useState("");
  const [timezone, setTimezone] = useState("Asia/Kolkata");
  const [weather, setWeather] = useState(null);
  const [time, setTime] = useState(null);
  const [loadingW, setLoadingW] = useState(false);
  const [loadingT, setLoadingT] = useState(false);
  const [errorW, setErrorW] = useState("");
  const [errorT, setErrorT] = useState("");

  const canFetchWeather = useMemo(
    () => city.trim().length > 0 && countryCode.trim().length > 0,
    [city, countryCode]
  );
  const canFetchTime = useMemo(() => timezone.trim().length > 0, [timezone]);

  const fetchWeather = async () => {
    if (!canFetchWeather) return;
    setLoadingW(true);
    setErrorW("");
    try {
      
      // Support inputs like: "Hyderabad" or "Hyderabad, India" (country must be provided in the Country field)
      const parts = city
        .split(",")
        .map((p) => p.trim())
        .filter(Boolean);
      const parsedCity = parts[0] || city.trim();
      const effectiveCountry = countryCode.trim();
      if (!effectiveCountry) {
        setErrorW("Please enter a country.");
        setLoadingW(false);
        return;
      }

      const params = new URLSearchParams();
      if (effectiveCountry) params.append("country", effectiveCountry);
      const qs = params.toString();
      const url = `${API_BASE}/weather/${encodeURIComponent(parsedCity)}${qs ? `?${qs}` : ""}`;
      const res = await fetch(url);
      const data = await res.json();
      if (data.error) setErrorW(data.error);
      setWeather(data);
    } catch (e) {
      setErrorW("Failed to reach backend");
    } finally {
      setLoadingW(false);
    }
  };

  const fetchTime = async () => {
    if (!canFetchTime) return;
    setLoadingT(true);
    setErrorT("");
    try {
      const res = await fetch(
        `${API_BASE}/time/${encodeURIComponent(timezone)}`
      );
      const data = await res.json();
      if (data.error) setErrorT(data.error);
      setTime(data);
    } catch (e) {
      setErrorT("Failed to reach backend");
    } finally {
      setLoadingT(false);
    }
  };

  const box = {
    maxWidth: 560,
    margin: "24px auto",
    padding: 24,
    borderRadius: 16,
    boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
    background: "#ffffff",
  };

  const input = {
    padding: "10px 12px",
    borderRadius: 12,
    border: "1px solid #ddd",
    width: "100%",
    fontSize: 16,
    outline: "none",
  };

  const button = {
    padding: "10px 14px",
    borderRadius: 12,
    border: "none",
    fontSize: 16,
    cursor: "pointer",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage: "C:\Users\Venkatesh Vadlamudi\Downloads\weather.jpg",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      <header style={{ textAlign: "center", padding: "28px 12px" }}>
        <h1 style={{ margin: 0 }}>🌤️ Weather & Time</h1>
        <p style={{ color: "#666", marginTop: 8 }}>
          Enter a city and timezone to see live data.
        </p>
      </header>

      <main style={{ padding: "0 12px" }}>
        {/* Weather Card */}
        <section style={box}>
          <h2 style={{ marginTop: 0 }}>Weather</h2>
          <div style={{ display: "grid", gap: 12 }}>
            <input
              style={input}
              placeholder="Enter city (e.g., Hyderabad or Hyderabad, India)"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
            <input
              style={input}
              placeholder="Country name (e.g., India, United States)"
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
            />
            <div style={{ display: "flex", gap: 10 }}>
              <button
                style={{
                  ...button,
                  background: canFetchWeather ? "#1f73ff" : "#c7d2fe",
                  color: "white",
                }}
                onClick={fetchWeather}
                disabled={!canFetchWeather || loadingW}
              >
                {loadingW ? "Loading..." : "Get Weather"}
              </button>
              <button
                style={{ ...button, background: "#eee" }}
                onClick={() => {
                  setWeather(null);
                  setErrorW("");
                  setCountryCode("");
                }}
              >
                Clear
              </button>
            </div>

            {errorW && (
              <div
                style={{
                  background: "#fff1f1",
                  color: "#b42318",
                  padding: 10,
                  borderRadius: 10,
                }}
              >
                {errorW}
              </div>
            )}

            {weather && !weather.error && (
              <div
                style={{
                  background: "#f4f8ff",
                  padding: 14,
                  borderRadius: 12,
                  lineHeight: 1.6,
                }}
              >
                <div>
                  <strong>City:</strong> {weather.city}
                </div>
                <div>
                  <strong>Condition:</strong> {weather.description}
                </div>
                <div>
                  <strong>Temperature:</strong> {weather.temperature}°C
                  {weather.feels_like != null && (
                    <> (feels {weather.feels_like}°C)</>
                  )}
                </div>
                {weather.humidity != null && (
                  <div>
                    <strong>Humidity:</strong> {weather.humidity}%
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* Time Card */}
        <section style={box}>
          <h2 style={{ marginTop: 0 }}>Time</h2>
          <div style={{ display: "grid", gap: 12 }}>
            <select
              style={input}
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
            >
              <option value="">Select a timezone...</option>
              {allTimezones.map((tz) => (
                <option key={tz.value} value={tz.value}>
                  {tz.label}
                </option>
              ))}
            </select>
            <div style={{ display: "flex", gap: 10 }}>
              <button
                style={{
                  ...button,
                  background: canFetchTime ? "#1f73ff" : "#c7d2fe",
                  color: "white",
                }}
                onClick={fetchTime}
                disabled={!canFetchTime || loadingT}
              >
                {loadingT ? "Loading..." : "Get Time"}
              </button>
              <button
                style={{ ...button, background: "#eee" }}
                onClick={() => {
                  setTime(null);
                  setErrorT("");
                }}
              >
                Clear
              </button>
            </div>

            {errorT && (
              <div
                style={{
                  background: "#fff1f1",
                  color: "#b42318",
                  padding: 10,
                  borderRadius: 10,
                }}
              >
                {errorT}
              </div>
            )}

            {time && !time.error && (
              <div
                style={{
                  background: "#f4f8ff",
                  padding: 14,
                  borderRadius: 12,
                  lineHeight: 1.6,
                }}
              >
                <div>
                  <strong>Timezone:</strong> {time.timezone}
                </div>
                <div>
                  <strong>Local time:</strong> {time.time}
                </div>
                <div>
                  <strong>ISO:</strong> {time.iso}
                </div>
              </div>
            )}
          </div>
        </section>

        <p style={{ textAlign: "center", color: "#777", marginBottom: 48 }}>
          Backend: <code>http://localhost:5000</code> • Frontend:{" "}
          <code>http://localhost:3000</code>
        </p>
      </main>
    </div>
  );
}
