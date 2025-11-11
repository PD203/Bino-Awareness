import Illustration from "../../assets/problem.mp4"

export const ProblemSection = () => {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-8">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Right: Illustration */}
          <div
            className="relative md:pr-12"
          >
            <div className="absolute inset-0 bg-destructive/10 blur-3xl rounded-full" />
            <video
              className="w-full h-auto rounded-2xl shadow-lg border border-border"
              src="https://res.cloudinary.com/dpfvh7e5x/video/upload/v1762841595/VID-20251111-WA0003_anhcge.mp4"
              autoPlay
              loop
              muted
              playsInline
            />
          </div>

          {/* Left: Text */}
          <div
            className="md:pl-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Tired of switching apps, calling vendors, or googling endlessly?
            </h2>
            <p className="text-xl text-muted-foreground">
              Finding local services shouldn't take 10 tabs and 20 minutes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
