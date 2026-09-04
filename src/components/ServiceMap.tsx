import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import countyBoundaries from '../data/countyBoundaries.json'
import type { FeatureCollection } from 'geojson'

export default function ServiceMap() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const map = L.map(containerRef.current, {
      scrollWheelZoom: false,
      zoomSnap: 0.1,
    })

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map)

    const boundaries = L.geoJSON(countyBoundaries as FeatureCollection, {
      style: {
        color: '#febd17',
        weight: 2,
        fillColor: '#febd17',
        fillOpacity: 0.1,
      },
      onEachFeature: (feature, layer) => {
        const name = feature.properties?.name
        if (name) layer.bindTooltip(`${name} County`, { sticky: true })
      },
    }).addTo(map)

    map.invalidateSize()
    map.fitBounds(boundaries.getBounds(), { padding: [16, 16] })

    return () => {
      map.remove()
    }
  }, [])

  return <div ref={containerRef} className="h-full w-full" />
}
