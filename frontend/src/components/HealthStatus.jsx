const statusContent = {
  loading: { label: 'Consultando servicio', className: 'health-status--loading' },
  connected: { label: 'Sistema operativo · Base de datos conectada', className: 'health-status--connected' },
  disconnected: { label: 'API disponible · Base de datos desconectada', className: 'health-status--disconnected' },
  unavailable: { label: 'API no disponible', className: 'health-status--unavailable' },
};

export default function HealthStatus({ status, onRetry }) {
  const content = statusContent[status] || statusContent.unavailable;

  return (
    <div className={`health-status ${content.className}`} role="status" aria-live="polite">
      <span className="health-status__dot" aria-hidden="true" />
      <span>{content.label}</span>
      {status === 'unavailable' && (
        <button className="health-status__retry" type="button" onClick={onRetry}>
          Reintentar
        </button>
      )}
    </div>
  );
}
