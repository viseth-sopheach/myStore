import { FiCheckCircle, FiAlertCircle, FiX, FiInfo } from 'react-icons/fi';

export default function Alert({
  type = 'error',
  children,
  className = '',
  onClose,
  title,
  dismissible = false,
  icon = true,
}) {
  const styles = {
    success: {
      container: 'border-[#cbe8e2] bg-[#f3fffb] text-[#1d7369]',
      icon: <FiCheckCircle className="w-5 h-5 flex-shrink-0" />,
    },
    error: {
      container: 'border-[#f4c2c7] bg-[#fff4f5] text-[#aa3140]',
      icon: <FiAlertCircle className="w-5 h-5 flex-shrink-0" />,
    },
    info: {
      container: 'border-[#d7e1ea] bg-[#f5f7fa] text-[#5b7088]',
      icon: <FiInfo className="w-5 h-5 flex-shrink-0" />,
    },
    warning: {
      container: 'border-[#f4c2c7] bg-[#fff4f5] text-[#aa3140]',
      icon: <FiAlertCircle className="w-5 h-5 flex-shrink-0" />,
    },
  };

  const alertStyle = styles[type] || styles.error;

  return (
    <div
      className={`rounded-3xl border px-4 py-3 text-sm font-bold flex items-start gap-3 ${alertStyle.container} ${className}`}
      role="alert"
    >
      {icon && alertStyle.icon}
      <div className="flex-1">
        {title && <div className="font-bold">{title}</div>}
        <div>{children}</div>
      </div>
      {dismissible && (
        <button
          onClick={onClose}
          className="flex-shrink-0 p-1 hover:opacity-70"
          aria-label="Dismiss alert"
        >
          <FiX className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
