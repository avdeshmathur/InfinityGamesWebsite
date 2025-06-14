import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

interface BackToHomeButtonProps {
  text?: string;
  className?: string;
}

export const BackToHomeButton = ({ 
  text = "Back to Home", 
  className = "" 
}: BackToHomeButtonProps) => {
  return (
    <div className="fixed top-4 left-4 z-50">
      <Link to="/">
        <Button
          variant="outline"
          className={`bg-white/10 hover:bg-white/20 text-white border-white/20 ${className}`}
          aria-label="Navigate back to home page"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {text}
        </Button>
      </Link>
    </div>
  );
}; 