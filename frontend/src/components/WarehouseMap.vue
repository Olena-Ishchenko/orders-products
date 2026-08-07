<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Leaflet's default marker icon paths break under Vite's bundling; point them
// at the bundled asset URLs instead.
delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: unknown })._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const props = defineProps<{
  lat: number;
  lng: number;
}>();

const container = ref<HTMLDivElement | null>(null);
let map: L.Map | null = null;
let marker: L.Marker | null = null;

onMounted(() => {
  if (!container.value) return;
  map = L.map(container.value, { zoomControl: false }).setView([props.lat, props.lng], 14);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
  }).addTo(map);
  marker = L.marker([props.lat, props.lng]).addTo(map);
});

watch(
  () => [props.lat, props.lng],
  ([lat, lng]) => {
    if (map && marker) {
      map.setView([lat, lng], 14);
      marker.setLatLng([lat, lng]);
    }
  },
);

onUnmounted(() => {
  map?.remove();
  map = null;
});
</script>

<template>
  <div ref="container" class="warehouse-map__canvas"></div>
</template>
