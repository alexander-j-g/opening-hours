import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface NewsletterPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NewsletterPopup({ isOpen, onClose }: NewsletterPopupProps) {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const newsletterMutation = useMutation({
    mutationFn: (email: string) => apiRequest("POST", "/api/newsletter", { email }),
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "You've been subscribed to our newsletter.",
      });
      setEmail("");
      onClose();
    },
    onError: (error: any) => {
      if (error.message.includes("409")) {
        toast({
          title: "Already subscribed",
          description: "This email is already subscribed to our newsletter.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Error",
          description: "Failed to subscribe. Please try again.",
          variant: "destructive",
        });
      }
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    newsletterMutation.mutate(email);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="citybee-element bg-white dark:bg-black border border-black dark:border-white p-8 max-w-md mx-4">
        {/* Close button */}
        <button 
          onClick={onClose}
          className="float-right text-xl font-bold text-black dark:text-white hover:opacity-70"
        >
          ×
        </button>

        {/* Content */}
        <div className="text-center mb-6">
          <p className="text-black dark:text-white mb-4 leading-relaxed">
            This summer, we will conduct a series of events in temporarily repurposed urban spaces.
          </p>
          <p className="text-black dark:text-white mb-6 font-medium">
            Be the first to know about upcoming delights:
          </p>
        </div>

        {/* Email form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full p-3 border border-black dark:border-white bg-white dark:bg-black text-black dark:text-white"
            required
            disabled={newsletterMutation.isPending}
          />
          <button
            type="submit"
            className="citybee-button w-full py-3 font-medium"
            disabled={newsletterMutation.isPending}
          >
            {newsletterMutation.isPending ? "Subscribing..." : "Subscribe"}
          </button>
        </form>
      </div>
    </div>
  );
}