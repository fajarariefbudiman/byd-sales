import { useState, useMemo } from "react";
import { MapPin, SlidersHorizontal, X, ChevronDown, Grid3X3, List, GitCompareArrows } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import PropertyCard from "../components/cards/PropertyCard";
import BackToTop from "../components/common/BackToTop";
import WhatsAppButton from "../components/common/WhatsAppButton";
import PropertyComparison, { CompareProperty } from "../components/PropertyComparison";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Checkbox } from "../components/ui/checkbox";
import { Slider } from "../components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "../components/ui/sheet";
import { cn } from "../lib/utils";
import { useToast } from "../hooks/use-toast";

const allProperties = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    name: "The Red Residence",
    location: "Jakarta Selatan",
    type: "Apartment",
    price: "IDR 2.5B",
    priceValue: 2500000000,
    beds: 3,
    baths: 2,
    area: "150 m²",
    status: "available" as const,
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    name: "Crimson Heights Tower",
    location: "BSD City, Tangerang",
    type: "Tower",
    price: "IDR 1.8B",
    priceValue: 1800000000,
    beds: 2,
    baths: 2,
    area: "95 m²",
    status: "limited" as const,
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    name: "Ruby Valley Estate",
    location: "Bali",
    type: "Villa",
    price: "IDR 5.2B",
    priceValue: 5200000000,
    beds: 4,
    baths: 3,
    area: "350 m²",
    status: "available" as const,
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    name: "Scarlet Park Homes",
    location: "Surabaya",
    type: "House",
    price: "IDR 3.1B",
    priceValue: 3100000000,
    beds: 4,
    baths: 3,
    area: "220 m²",
    status: "available" as const,
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    name: "Imperial Grand Living",
    location: "Bandung",
    type: "Apartment",
    price: "IDR 1.5B",
    priceValue: 1500000000,
    beds: 2,
    baths: 1,
    area: "85 m²",
    status: "limited" as const,
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    name: "Garnet Bay Residences",
    location: "Jakarta Utara",
    type: "Apartment",
    price: "IDR 4.2B",
    priceValue: 4200000000,
    beds: 3,
    baths: 2,
    area: "180 m²",
    status: "available" as const,
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=800&q=80",
    name: "Topaz Heights",
    location: "Semarang",
    type: "Tower",
    price: "IDR 2.1B",
    priceValue: 2100000000,
    beds: 2,
    baths: 2,
    area: "110 m²",
    status: "available" as const,
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80",
    name: "Onyx Square",
    location: "Medan",
    type: "Apartment",
    price: "IDR 1.2B",
    priceValue: 1200000000,
    beds: 1,
    baths: 1,
    area: "65 m²",
    status: "available" as const,
  },
  {
    id: 9,
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80",
    name: "Diamond Creek Villas",
    location: "Bali",
    type: "Villa",
    price: "IDR 8.5B",
    priceValue: 8500000000,
    beds: 5,
    baths: 4,
    area: "450 m²",
    status: "limited" as const,
  },
  {
    id: 10,
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
    name: "Emerald Terrace",
    location: "Jakarta Selatan",
    type: "House",
    price: "IDR 6.8B",
    priceValue: 6800000000,
    beds: 5,
    baths: 4,
    area: "380 m²",
    status: "available" as const,
  },
  {
    id: 11,
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80",
    name: "Pearl Harbor Residence",
    location: "Surabaya",
    type: "Apartment",
    price: "IDR 2.8B",
    priceValue: 2800000000,
    beds: 3,
    baths: 2,
    area: "140 m²",
    status: "available" as const,
  },
  {
    id: 12,
    image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80",
    name: "Coral Springs Estate",
    location: "Bandung",
    type: "House",
    price: "IDR 4.5B",
    priceValue: 4500000000,
    beds: 4,
    baths: 3,
    area: "280 m²",
    status: "available" as const,
  },
];

const locations = ["Jakarta Selatan", "Jakarta Utara", "BSD City, Tangerang", "Bali", "Surabaya", "Bandung", "Semarang", "Medan"];
const propertyTypes = ["Apartment", "House", "Villa", "Tower"];
const statusOptions = ["available", "limited", "sold-out"];

const ITEMS_PER_PAGE = 6;

const Developments = () => {
  const { toast } = useToast();
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedStatus, setSelectedStatus] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 10000000000]);
  const [sortBy, setSortBy] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [compareList, setCompareList] = useState<CompareProperty[]>([]);
  const [compareModalOpen, setCompareModalOpen] = useState(false);

  const toggleCompare = (property: (typeof allProperties)[0]) => {
    const compareProperty: CompareProperty = {
      id: property.id,
      name: property.name,
      location: property.location,
      price: property.price,
      image: property.image,
      type: property.type,
      bedrooms: String(property.beds),
      bathrooms: String(property.baths),
      size: property.area,
      parking: "1",
      status: property.status === "available" ? "Available" : property.status === "limited" ? "Limited" : "Sold Out",
      features: ["Swimming Pool", "Gym", "Security 24/7", "Parking"],
    };

    if (compareList.find((p) => p.id === property.id)) {
      setCompareList(compareList.filter((p) => p.id !== property.id));
    } else if (compareList.length < 3) {
      setCompareList([...compareList, compareProperty]);
      toast({ title: "Added to comparison", description: `${property.name} added. (${compareList.length + 1}/3)` });
    } else {
      toast({ title: "Maximum reached", description: "You can compare up to 3 properties.", variant: "destructive" });
    }
  };

  const removeFromCompare = (id: number) => {
    setCompareList(compareList.filter((p) => p.id !== id));
  };

  const toggleFilter = (value: string, list: string[], setter: (val: string[]) => void) => {
    if (list.includes(value)) {
      setter(list.filter((v) => v !== value));
    } else {
      setter([...list, value]);
    }
  };

  const clearAllFilters = () => {
    setSelectedLocations([]);
    setSelectedTypes([]);
    setSelectedStatus([]);
    setPriceRange([0, 10000000000]);
    setSearchQuery("");
    setCurrentPage(1);
  };

  const filteredProperties = useMemo(() => {
    let result = [...allProperties];

    // Search filter
    if (searchQuery) {
      result = result.filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.location.toLowerCase().includes(searchQuery.toLowerCase()));
    }

    // Location filter
    if (selectedLocations.length > 0) {
      result = result.filter((p) => selectedLocations.includes(p.location));
    }

    // Type filter
    if (selectedTypes.length > 0) {
      result = result.filter((p) => selectedTypes.includes(p.type));
    }

    // Status filter
    if (selectedStatus.length > 0) {
      result = result.filter((p) => selectedStatus.includes(p.status));
    }

    // Price filter
    result = result.filter((p) => p.priceValue >= priceRange[0] && p.priceValue <= priceRange[1]);

    // Sorting
    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.priceValue - b.priceValue);
        break;
      case "price-high":
        result.sort((a, b) => b.priceValue - a.priceValue);
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        // newest - keep original order
        break;
    }

    return result;
  }, [selectedLocations, selectedTypes, selectedStatus, priceRange, sortBy, searchQuery]);

  const totalPages = Math.ceil(filteredProperties.length / ITEMS_PER_PAGE);
  const paginatedProperties = filteredProperties.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const activeFiltersCount = selectedLocations.length + selectedTypes.length + selectedStatus.length + (priceRange[0] > 0 || priceRange[1] < 10000000000 ? 1 : 0);

  const formatPrice = (value: number) => {
    if (value >= 1000000000) {
      return `IDR ${(value / 1000000000).toFixed(1)}B`;
    }
    return `IDR ${(value / 1000000).toFixed(0)}M`;
  };

  const FilterContent = () => (
    <div className="space-y-8">
      {/* Search */}
      <div>
        <Label className="text-sm font-semibold text-foreground mb-3 block">Search</Label>
        <Input
          placeholder="Search properties..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setCurrentPage(1);
          }}
          className="w-full"
        />
      </div>

      {/* Location Filter */}
      <div>
        <Label className="text-sm font-semibold text-foreground mb-3 block">Location</Label>
        <div className="space-y-2">
          {locations.map((location) => (
            <div
              key={location}
              className="flex items-center space-x-2"
            >
              <Checkbox
                id={`location-${location}`}
                checked={selectedLocations.includes(location)}
                onCheckedChange={() => {
                  toggleFilter(location, selectedLocations, setSelectedLocations);
                  setCurrentPage(1);
                }}
              />
              <label
                htmlFor={`location-${location}`}
                className="text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
              >
                {location}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Property Type Filter */}
      <div>
        <Label className="text-sm font-semibold text-foreground mb-3 block">Property Type</Label>
        <div className="space-y-2">
          {propertyTypes.map((type) => (
            <div
              key={type}
              className="flex items-center space-x-2"
            >
              <Checkbox
                id={`type-${type}`}
                checked={selectedTypes.includes(type)}
                onCheckedChange={() => {
                  toggleFilter(type, selectedTypes, setSelectedTypes);
                  setCurrentPage(1);
                }}
              />
              <label
                htmlFor={`type-${type}`}
                className="text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
              >
                {type}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div>
        <Label className="text-sm font-semibold text-foreground mb-3 block">Price Range</Label>
        <div className="px-2">
          <Slider
            value={priceRange}
            onValueChange={(value) => {
              setPriceRange(value);
              setCurrentPage(1);
            }}
            min={0}
            max={10000000000}
            step={100000000}
            className="mb-4"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{formatPrice(priceRange[0])}</span>
            <span>{formatPrice(priceRange[1])}</span>
          </div>
        </div>
      </div>

      {/* Status Filter */}
      <div>
        <Label className="text-sm font-semibold text-foreground mb-3 block">Status</Label>
        <div className="space-y-2">
          {statusOptions.map((status) => (
            <div
              key={status}
              className="flex items-center space-x-2"
            >
              <Checkbox
                id={`status-${status}`}
                checked={selectedStatus.includes(status)}
                onCheckedChange={() => {
                  toggleFilter(status, selectedStatus, setSelectedStatus);
                  setCurrentPage(1);
                }}
              />
              <label
                htmlFor={`status-${status}`}
                className="text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors capitalize"
              >
                {status.replace("-", " ")}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      {activeFiltersCount > 0 && (
        <Button
          variant="outline"
          className="w-full"
          onClick={clearAllFilters}
        >
          Clear All Filters
        </Button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Banner */}
      <section className="relative pt-20 pb-16 bg-foreground">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80"
            alt="Developments"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative container-custom py-16 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-background mb-4">Our Developments</h1>
          <p className="text-background/80 text-lg max-w-2xl mx-auto">Discover your perfect property from our extensive portfolio of premium developments across Indonesia.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Desktop Sidebar */}
            <aside className="hidden lg:block w-72 shrink-0">
              <div className="sticky top-24 bg-card rounded-xl border border-border p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-lg text-card-foreground">Filters</h3>
                  {activeFiltersCount > 0 && <Badge variant="secondary">{activeFiltersCount} active</Badge>}
                </div>
                <FilterContent />
              </div>
            </aside>

            {/* Property Grid */}
            <div className="flex-1">
              {/* Toolbar */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
                <div className="flex items-center gap-4">
                  {/* Mobile Filter Button */}
                  <Sheet
                    open={mobileFiltersOpen}
                    onOpenChange={setMobileFiltersOpen}
                  >
                    <SheetTrigger asChild>
                      <Button
                        variant="outline"
                        className="lg:hidden"
                      >
                        <SlidersHorizontal className="w-4 h-4 mr-2" />
                        Filters
                        {activeFiltersCount > 0 && <Badge className="ml-2 bg-primary text-primary-foreground">{activeFiltersCount}</Badge>}
                      </Button>
                    </SheetTrigger>
                    <SheetContent
                      side="left"
                      className="w-80 overflow-y-auto"
                    >
                      <SheetHeader>
                        <SheetTitle>Filters</SheetTitle>
                      </SheetHeader>
                      <div className="mt-6">
                        <FilterContent />
                      </div>
                    </SheetContent>
                  </Sheet>

                  <p className="text-muted-foreground">
                    <span className="font-semibold text-foreground">{filteredProperties.length}</span> properties found
                  </p>
                </div>

                {/* Sort Dropdown */}
                <Select
                  value={sortBy}
                  onValueChange={setSortBy}
                >
                  <SelectTrigger className="w-48 bg-card">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent className="bg-card border border-border z-50">
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="name">Name: A to Z</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Active Filters Tags */}
              {activeFiltersCount > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedLocations.map((loc) => (
                    <Badge
                      key={loc}
                      variant="secondary"
                      className="cursor-pointer hover:bg-destructive hover:text-destructive-foreground"
                      onClick={() => toggleFilter(loc, selectedLocations, setSelectedLocations)}
                    >
                      {loc}
                      <X className="w-3 h-3 ml-1" />
                    </Badge>
                  ))}
                  {selectedTypes.map((type) => (
                    <Badge
                      key={type}
                      variant="secondary"
                      className="cursor-pointer hover:bg-destructive hover:text-destructive-foreground"
                      onClick={() => toggleFilter(type, selectedTypes, setSelectedTypes)}
                    >
                      {type}
                      <X className="w-3 h-3 ml-1" />
                    </Badge>
                  ))}
                  {selectedStatus.map((status) => (
                    <Badge
                      key={status}
                      variant="secondary"
                      className="cursor-pointer hover:bg-destructive hover:text-destructive-foreground capitalize"
                      onClick={() => toggleFilter(status, selectedStatus, setSelectedStatus)}
                    >
                      {status.replace("-", " ")}
                      <X className="w-3 h-3 ml-1" />
                    </Badge>
                  ))}
                </div>
              )}

              {/* Property Grid */}
              {paginatedProperties.length > 0 ? (
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {paginatedProperties.map((property) => (
                    <div
                      key={property.id}
                      className="relative group"
                    >
                      <Link to={`/developments/${property.id}`}>
                        <PropertyCard {...property} />
                      </Link>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          toggleCompare(property);
                        }}
                        className={cn(
                          "absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all",
                          compareList.find((p) => p.id === property.id) ? "bg-primary text-primary-foreground" : "bg-background/80 text-foreground hover:bg-primary hover:text-primary-foreground"
                        )}
                      >
                        <GitCompareArrows className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 bg-muted rounded-xl">
                  <MapPin className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-foreground mb-2">No properties found</h3>
                  <p className="text-muted-foreground mb-6">Try adjusting your filters to find more properties.</p>
                  <Button
                    variant="outline"
                    onClick={clearAllFilters}
                  >
                    Clear All Filters
                  </Button>
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-12">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(currentPage - 1)}
                  >
                    Previous
                  </Button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <Button
                      key={page}
                      variant={page === currentPage ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCurrentPage(page)}
                      className={cn("w-10", page === currentPage && "bg-primary text-primary-foreground")}
                    >
                      {page}
                    </Button>
                  ))}
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage(currentPage + 1)}
                  >
                    Next
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <BackToTop />
      <WhatsAppButton />

      {/* Compare Button */}
      {compareList.length > 0 && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40">
          <Button
            onClick={() => setCompareModalOpen(true)}
            className="shadow-xl flex items-center gap-2"
          >
            <GitCompareArrows className="w-4 h-4" />
            Compare ({compareList.length})
          </Button>
        </div>
      )}

      {/* Comparison Modal */}
      <PropertyComparison
        properties={compareList}
        isOpen={compareModalOpen}
        onClose={() => setCompareModalOpen(false)}
        onRemove={removeFromCompare}
      />
    </div>
  );
};

export default Developments;
