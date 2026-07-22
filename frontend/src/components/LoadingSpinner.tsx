import { Loader2 } from "lucide-react";

interface LoadingSpinnerProps {
  message?: string;
  fullScreen?: boolean;
}

export default function LoadingSpinner({
  message = "Cargando...",
  fullScreen = false,
}: LoadingSpinnerProps) {
  if (fullScreen) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="h-10 w-10 text-primary-500 animate-spin" />
        <p className="mt-3 text-gray-500">{message}</p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-8">
      <Loader2 className="h-6 w-6 text-primary-500 animate-spin mr-2" />
      <span className="text-gray-500 text-sm">{message}</span>
    </div>
  );
}
