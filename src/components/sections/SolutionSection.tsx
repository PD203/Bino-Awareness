
import Illustration from "../../assets/solution.mp4"

export const SolutionSection = () => {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-8">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Left: Text */}
          <div
            className="md:pr-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              One Message. <span className="text-primary">Multiple Offers.</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Just text Bino. Get verified offers from nearby businesses instantly.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-message-circle h-6 w-6 text-primary"><path d="M7.9 20A9 9 9 0 1 0 4 16.1L2 22Z"/></svg>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">One Chat. Everything.</h3>
                  <p className="text-muted-foreground">No app switching. Just send a message on WhatsApp.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-zap h-6 w-6 text-primary"><path d="M4 14c-1.1 0-2-.9-2-2V2c0-1.1.9-2 2-2h16c1.1 0 2 .9 2 2v10c0 1.1-.9 2-2 2h-2.5l-2.5 6-2.5-6H4Z"/></svg>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Instant Offers</h3>
                  <p className="text-muted-foreground">Get multiple verified vendor offers in seconds.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield h-6 w-6 text-primary"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Verified Vendors</h3>
                  <p className="text-muted-foreground">Every service provider is pre-verified and rated.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Illustration */}
          <div
            className="relative md:pl-12"
          >
            <div className="absolute inset-0 bg-destructive/10 blur-3xl rounded-full" />
            <video
              className="w-full h-auto rounded-2xl shadow-lg border border-border"
              src="https://res.cloudinary.com/dpfvh7e5x/video/upload/v1762841617/VID-20251111-WA0002_hnyzby.mp4"
              autoPlay
              loop
              muted
              playsInline
            />
          </div>
        </div>
      </div>
    </section>
  );
};
