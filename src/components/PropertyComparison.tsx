import { X, MapPin, Bed, Bath, Ruler, Car, Check, Minus } from "lucide-react";
import { Button } from "../components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../components/ui/dialog";

export interface CompareProperty {
  id: number;
  name: string;
  location: string;
  price: string;
  image: string;
  type: string;
  bedrooms: string;
  bathrooms: string;
  size: string;
  parking: string;
  status: string;
  features: string[];
}

interface PropertyComparisonProps {
  properties: CompareProperty[];
  isOpen: boolean;
  onClose: () => void;
  onRemove: (id: number) => void;
}

const allFeatures = ["Swimming Pool", "Gym", "Security 24/7", "Garden", "Clubhouse", "Playground", "Smart Home", "Parking"];

const PropertyComparison = ({ properties, isOpen, onClose, onRemove }: PropertyComparisonProps) => {
  if (properties.length === 0) return null;

  return (
    <Dialog
      open={isOpen}
      onOpenChange={onClose}
    >
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Compare Properties ({properties.length}/3)</DialogTitle>
        </DialogHeader>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="text-left p-4 bg-muted/50 font-medium text-muted-foreground w-32">Property</th>
                {properties.map((property) => (
                  <th
                    key={property.id}
                    className="p-4 bg-muted/50 min-w-[200px]"
                  >
                    <div className="relative">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute -top-2 -right-2 h-6 w-6"
                        onClick={() => onRemove(property.id)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                      <img
                        src={property.image}
                        alt={property.name}
                        className="w-full h-32 object-cover rounded-lg mb-3"
                      />
                      <h3 className="font-semibold text-foreground">{property.name}</h3>
                      <p className="text-sm text-muted-foreground flex items-center justify-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {property.location}
                      </p>
                    </div>
                  </th>
                ))}
                {Array.from({ length: 3 - properties.length }).map((_, i) => (
                  <th
                    key={`empty-${i}`}
                    className="p-4 bg-muted/50 min-w-[200px]"
                  >
                    <div className="h-32 border-2 border-dashed border-border rounded-lg flex items-center justify-center text-muted-foreground">Add property</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border">
                <td className="p-4 font-medium text-muted-foreground">Price</td>
                {properties.map((property) => (
                  <td
                    key={property.id}
                    className="p-4 text-center"
                  >
                    <span className="text-lg font-bold text-primary">{property.price}</span>
                  </td>
                ))}
                {Array.from({ length: 3 - properties.length }).map((_, i) => (
                  <td
                    key={`empty-${i}`}
                    className="p-4 text-center text-muted-foreground"
                  >
                    -
                  </td>
                ))}
              </tr>
              <tr className="border-b border-border">
                <td className="p-4 font-medium text-muted-foreground">Type</td>
                {properties.map((property) => (
                  <td
                    key={property.id}
                    className="p-4 text-center text-foreground"
                  >
                    {property.type}
                  </td>
                ))}
                {Array.from({ length: 3 - properties.length }).map((_, i) => (
                  <td
                    key={`empty-${i}`}
                    className="p-4 text-center text-muted-foreground"
                  >
                    -
                  </td>
                ))}
              </tr>
              <tr className="border-b border-border">
                <td className="p-4 font-medium text-muted-foreground">Status</td>
                {properties.map((property) => (
                  <td
                    key={property.id}
                    className="p-4 text-center"
                  >
                    <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${property.status === "Available" ? "bg-green-100 text-green-700" : property.status === "Limited" ? "bg-orange-100 text-orange-700" : "bg-gray-100 text-gray-700"}`}>
                      {property.status}
                    </span>
                  </td>
                ))}
                {Array.from({ length: 3 - properties.length }).map((_, i) => (
                  <td
                    key={`empty-${i}`}
                    className="p-4 text-center text-muted-foreground"
                  >
                    -
                  </td>
                ))}
              </tr>
              <tr className="border-b border-border">
                <td className="p-4 font-medium text-muted-foreground">
                  <Bed className="h-4 w-4 inline mr-1" /> Bedrooms
                </td>
                {properties.map((property) => (
                  <td
                    key={property.id}
                    className="p-4 text-center text-foreground"
                  >
                    {property.bedrooms}
                  </td>
                ))}
                {Array.from({ length: 3 - properties.length }).map((_, i) => (
                  <td
                    key={`empty-${i}`}
                    className="p-4 text-center text-muted-foreground"
                  >
                    -
                  </td>
                ))}
              </tr>
              <tr className="border-b border-border">
                <td className="p-4 font-medium text-muted-foreground">
                  <Bath className="h-4 w-4 inline mr-1" /> Bathrooms
                </td>
                {properties.map((property) => (
                  <td
                    key={property.id}
                    className="p-4 text-center text-foreground"
                  >
                    {property.bathrooms}
                  </td>
                ))}
                {Array.from({ length: 3 - properties.length }).map((_, i) => (
                  <td
                    key={`empty-${i}`}
                    className="p-4 text-center text-muted-foreground"
                  >
                    -
                  </td>
                ))}
              </tr>
              <tr className="border-b border-border">
                <td className="p-4 font-medium text-muted-foreground">
                  <Ruler className="h-4 w-4 inline mr-1" /> Size
                </td>
                {properties.map((property) => (
                  <td
                    key={property.id}
                    className="p-4 text-center text-foreground"
                  >
                    {property.size}
                  </td>
                ))}
                {Array.from({ length: 3 - properties.length }).map((_, i) => (
                  <td
                    key={`empty-${i}`}
                    className="p-4 text-center text-muted-foreground"
                  >
                    -
                  </td>
                ))}
              </tr>
              <tr className="border-b border-border">
                <td className="p-4 font-medium text-muted-foreground">
                  <Car className="h-4 w-4 inline mr-1" /> Parking
                </td>
                {properties.map((property) => (
                  <td
                    key={property.id}
                    className="p-4 text-center text-foreground"
                  >
                    {property.parking}
                  </td>
                ))}
                {Array.from({ length: 3 - properties.length }).map((_, i) => (
                  <td
                    key={`empty-${i}`}
                    className="p-4 text-center text-muted-foreground"
                  >
                    -
                  </td>
                ))}
              </tr>
              <tr>
                <td
                  colSpan={4}
                  className="p-4 bg-muted/30 font-semibold text-foreground"
                >
                  Features & Amenities
                </td>
              </tr>
              {allFeatures.map((feature) => (
                <tr
                  key={feature}
                  className="border-b border-border"
                >
                  <td className="p-4 text-sm text-muted-foreground">{feature}</td>
                  {properties.map((property) => (
                    <td
                      key={property.id}
                      className="p-4 text-center"
                    >
                      {property.features.includes(feature) ? <Check className="h-5 w-5 text-green-500 mx-auto" /> : <Minus className="h-5 w-5 text-gray-300 mx-auto" />}
                    </td>
                  ))}
                  {Array.from({ length: 3 - properties.length }).map((_, i) => (
                    <td
                      key={`empty-${i}`}
                      className="p-4 text-center"
                    >
                      <Minus className="h-5 w-5 text-gray-300 mx-auto" />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PropertyComparison;
