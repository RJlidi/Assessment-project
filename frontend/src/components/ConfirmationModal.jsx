const ConfirmationModal = ({ isOpen, onClose, onConfirm, title, message, confirmText, confirmButtonColor = 'red' }) => {
  if (!isOpen)
    return null;

  let buttonStyling = '';
  if (confirmButtonColor === 'red')
    buttonStyling = '!bg-red-600 hover:!bg-red-700';

  if (confirmButtonColor === 'green')
    buttonStyling = '!bg-emerald-600 hover:!bg-emerald-700';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 backdrop-blur-md bg-black/10"
        onClick={onClose}
      ></div>
      <div className="relative bg-white rounded-lg shadow-xl max-w-lg w-full">
        <div className="p-6">
          <div className="flex items-start gap-4">
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-2">
                {title}
              </h3>
              <p className="text-sm text-slate-600 mb-4">
                {message}
              </p>
              {/* The messages below could be accepted as props too, but since it's a confirmation modal, I hard coded them instead */}
              <div className="warning-box">
                <div className="flex">
                  <span className="text-amber-400 mr-2">⚠️</span>
                  <div>
                    <p className="text-sm text-amber-700 font-medium">
                      Warning: This action is irreversible
                    </p>
                    <p className="text-amber-600 text-xs">
                      Once confirmed, this decision cannot be changed or undone.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="px-6 py-4 flex justify-end gap-3">
            <button
              onClick={onClose}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className={`btn-sm-primary ${buttonStyling}`}
            >
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;