function LoadingSpinner() {
  return (
    <div className="py-5">
      {/* Central Spinner */}
      <div className="d-flex justify-content-center align-items-center mb-5">
        <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem', borderWidth: '0.25em' }}>
          <span className="visually-hidden">Loading...</span>
        </div>
        <span className="ms-3 fw-medium text-muted">Retrieving dashboard information...</span>
      </div>

      {/* Card Skeleton Loader */}
      <div className="row g-4 mt-2">
        {[1, 2, 3].map((num) => (
          <div key={num} className="col-12 col-md-6 col-lg-4 animate-pulse">
            <div className="card shadow-sm p-4" style={{ border: 'none', borderRadius: 'var(--radius-lg)' }}>
              <div className="d-flex align-items-center mb-3">
                <div className="rounded-circle bg-light" style={{ width: '40px', height: '40px' }}></div>
                <div className="ms-3 w-50">
                  <div className="bg-light rounded mb-2" style={{ height: '16px' }}></div>
                  <div className="bg-light rounded w-75" style={{ height: '12px' }}></div>
                </div>
              </div>
              <div className="bg-light rounded w-100 mb-2" style={{ height: '14px' }}></div>
              <div className="bg-light rounded w-100 mb-3" style={{ height: '14px' }}></div>
              <div className="d-flex gap-2">
                <div className="bg-light rounded" style={{ height: '35px', width: '90px' }}></div>
                <div className="bg-light rounded" style={{ height: '35px', width: '70px' }}></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LoadingSpinner;
