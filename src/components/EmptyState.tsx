import { Link } from 'react-router-dom';

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: string;
  actionText?: string;
  actionPath?: string;
}

const EmptyState = ({ 
  title, 
  description, 
  icon = '🛍️', 
  actionText = 'Continue Shopping', 
  actionPath = '/shop' 
}: EmptyStateProps) => {
  return (
    <div className="text-center py-20 px-4">
      <div className="text-6xl mb-4" aria-hidden="true">
        {icon}
      </div>
      <h2 className="font-serif text-3xl text-gray-900 mb-2">
        {title}
      </h2>
      <p className="text-gray-600 max-w-md mx-auto mb-6">
        {description}
      </p>
      {actionPath && (
        <Link
          to={actionPath}
          className="inline-block bg-gold hover:bg-opacity-90 text-white px-6 py-3 rounded-sm font-medium transition-colors"
        >
          {actionText}
        </Link>
      )}
    </div>
  );
};

export default EmptyState;