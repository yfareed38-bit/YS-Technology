// components/ServicesPreview.tsx
"use client";

import { services } from "@/data/services";
import Card from "./Card";
import {
  GlobeAltIcon,
  PhoneIcon,
  LightBulbIcon,
} from "@heroicons/react/24/outline";

export default function ServicesPreview() {
  // Map icons
  const iconMap: Record<string, any> = {
    GlobeAltIcon: <GlobeAltIcon className="h-6 w-6" />,
    PhoneIcon: <PhoneIcon className="h-6 w-6" />,
    LightBulbIcon: <LightBulbIcon className="h-6 w-6" />,
  };

  // Preview only the first 3 core services
  const previewList = services.slice(0, 3);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {previewList.map((srv) => (
        <Card
          key={srv.slug}
          title={srv.title}
          description={srv.description}
          href={`/services/${srv.slug}`}
          icon={iconMap[srv.iconName] || <GlobeAltIcon className="h-6 w-6" />}
        />
      ))}
    </div>
  );
}
