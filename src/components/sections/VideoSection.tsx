import { useState } from "react";
import { Play, X } from "lucide-react";
import { Button } from "../ui/button";

const VideoSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <section className="section-padding bg-foreground">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Our Vision
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-background mt-2 mb-4">
            See Our Vision in Action
          </h2>
          <p className="text-background/70 text-lg">
            Experience the RedEstate difference through our journey of excellence, 
            innovation, and commitment to creating exceptional living spaces.
          </p>
        </div>

        {/* Video Container */}
        <div className="relative max-w-5xl mx-auto">
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
            {!isPlaying ? (
              <>
                <img
                  src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1280&q=80"
                  alt="Video thumbnail"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-foreground/40" />
                
                {/* Play Button */}
                <button
                  onClick={() => setIsPlaying(true)}
                  className="absolute inset-0 flex items-center justify-center group"
                >
                  <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl shadow-lg">
                    <Play className="w-10 h-10 text-primary-foreground ml-1" fill="currentColor" />
                  </div>
                </button>
              </>
            ) : (
              <>
                <video
                  autoPlay
                  controls
                  className="w-full h-full object-cover"
                >
                  <source
                    src="https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-city-buildings-397-large.mp4"
                    type="video/mp4"
                  />
                </video>
                <button
                  onClick={() => setIsPlaying(false)}
                  className="absolute top-4 right-4 w-10 h-10 bg-background rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 hover:scale-110"
                >
                  <X className="w-5 h-5 text-foreground" />
                </button>
              </>
            )}
          </div>

          {/* Decorative Elements */}
          <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-primary/30 rounded-2xl -z-10" />
          <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-primary/30 rounded-2xl -z-10" />
        </div>

        {/* Description */}
        <div className="text-center mt-12">
          <p className="text-background/70 max-w-2xl mx-auto">
            From concept to completion, discover how we transform visions into 
            reality. Our dedicated team works tirelessly to ensure every project 
            exceeds expectations.
          </p>
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
