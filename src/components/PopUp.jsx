export default function Popup({ data, show, onClose }) {
    if (!show) return null;

    return (
        <div
            className="modal fade show d-block"
            tabIndex="-1"
            style={{ backgroundColor: "rgba(0,0,0,0.5)", zIndex: 1055 }}
            onClick={onClose}
        >
            <div
                className="modal-dialog modal-dialog-centered"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="modal-content rounded-4 shadow">

                    <div className="modal-header">
                        <h5 className="modal-title">
                            Submitted Data
                            
                        </h5>
                        <button
                            type="button"
                            className="btn-close"
                            aria-label="Close"
                            onClick={onClose}
                        />
                    </div>

                    <div className="modal-body">
                        <pre className="mb-0">
                            {JSON.stringify(data, null, 2)}
                        </pre>
                    </div>

                    <div className="modal-footer">
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={onClose}
                        >
                            Dismiss
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}
