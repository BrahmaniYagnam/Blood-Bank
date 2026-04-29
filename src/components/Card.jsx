/**
 * Reusable Card Component
 * For displaying content in a card layout
 */
const Card = ({ children, title, subtitle, className = '', hover = false }) => {
  return (
    <div
      className={`
        bg-white dark:bg-dark-card rounded-xl shadow-md border border-slate-100 dark:border-slate-700/50 p-6
        ${hover ? 'hover:shadow-xl dark:hover:shadow-none hover:-translate-y-1 transition-all duration-300' : ''}
        ${className}
      `}
    >
      {(title || subtitle) && (
        <div className="mb-4 border-b border-slate-100 dark:border-slate-700/50 pb-3">
          {title && (
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">
              {title}
            </h3>
          )}
          {subtitle && (
            <p className="text-sm text-slate-600 dark:text-slate-400">{subtitle}</p>
          )}
        </div>
      )}
      {children}
    </div>
  );
};

export default Card;