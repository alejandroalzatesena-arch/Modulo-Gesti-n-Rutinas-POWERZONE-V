import app from "./app";

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`
  ====================================
  🏋️  PowerZone API Server
  ====================================
  Puerto:     ${PORT}
  Entorno:    ${process.env.NODE_ENV || "development"}
  API:        http://localhost:${PORT}/api
  Health:     http://localhost:${PORT}/api/health
  ====================================
  `);
});
