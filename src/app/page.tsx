"use client";

import { useState } from "react";

import styles from "./page.module.css";

import Map from "./components/map/Map";
import MapSearch from "./components/map/MapSearch";
import EventList from "./components/event/EventList";
import EventDialog from "./components/event/EventDialog";

type Location = {
  latitude: number;
  longitude: number;
};

export default function Home() {
  const [targetLocation, setTargetLocation] =
    useState<Location | null>(null);

  const [selectedLocation, setSelectedLocation] =
    useState<Location | null>(null);

  const [isEventDialogOpen, setIsEventDialogOpen] =
    useState(false);

  const [selectedAddress, setSelectedAddress] =
    useState("");

  function handleSearchLocation(
    latitude: number,
    longitude: number
  ) {
    setTargetLocation({
      latitude,
      longitude,
    });
  }

  async function handleMapClick(
    latitude: number,
    longitude: number
  ) {
    setSelectedLocation({
      latitude,
      longitude,
    });

      setIsEventDialogOpen(true);
      setSelectedAddress("Определение адреса...");

      try {
        const response = await fetch(
          `/api/geocoding?lat=${latitude}&lon=${longitude}`
        );

        if (!response.ok) {
          throw new Error("Не удалось получить адрес");
        }

        const data = await response.json();

        setSelectedAddress(
          data.display_name || "Адрес не определён"
        );
      } catch (error) {
        console.error("Ошибка определения адреса:", error);

        setSelectedAddress("Адрес не определён");
      }
    }

  function handleCloseDialog() {
    setIsEventDialogOpen(false);
    setSelectedLocation(null);
    setSelectedAddress("");
  }

  function handlePublish(data: {
    title: string;
    description: string;
  }) {
    console.log("НОВОЕ СОБЫТИЕ:", {
      ...data,
      location: selectedLocation,
      address: selectedAddress,
      createdAt: new Date().toISOString(),
    });

    handleCloseDialog();
  }

  return (
    <main className={styles.page}>
      <header className={styles.topbar}>
        <div className={styles.brand}>
          <span className={styles.brandTitle}>
            MAPOSINT
          </span>

          <span className={styles.brandStatus}>
            LIVE
          </span>
        </div>

        <div className={styles.searchContainer}>
          <MapSearch
            onSelectLocation={handleSearchLocation}
          />
        </div>

        <div className={styles.topbarActions}>
          <button
            className={styles.iconButton}
            type="button"
            title="Информация"
          >
            i
          </button>

          <button
            className={styles.iconButton}
            type="button"
            title="Помощь"
          >
            ?
          </button>

          <button
            className={styles.iconButton}
            type="button"
            title="Настройки"
          >
            ⚙
          </button>

          <button
            className={styles.iconButton}
            type="button"
            title="Центрирование карты"
          >
            ⌖
          </button>

          <button
            className={styles.iconButton}
            type="button"
            title="Полный экран"
          >
            ⛶
          </button>
        </div>
      </header>

      <section className={styles.workspace}>
        <div className={styles.mapContainer}>
          <Map
            targetLocation={targetLocation}
            selectedLocation={selectedLocation}
            onMapClick={handleMapClick}
          />

          <div className={styles.mapControls}>
            <button
              className={styles.mapControlButton}
              type="button"
            >
              +
            </button>

            <button
              className={styles.mapControlButton}
              type="button"
            >
              −
            </button>

            <button
              className={styles.mapControlButton}
              type="button"
            >
              ⌖
            </button>
          </div>

          {isEventDialogOpen && (
            <EventDialog
              address={selectedAddress}
              onClose={handleCloseDialog}
              onPublish={handlePublish}
            />
          )}
        </div>

        <aside className={styles.sidebar}>
          <div className={styles.sidebarHeader}>
            <div>
              <h2 className={styles.sidebarTitle}>
                События
              </h2>

              <span className={styles.sidebarSubtitle}>
                Последние публикации
              </span>
            </div>

            <button
              className={styles.sidebarFilter}
              type="button"
              title="Фильтр"
            >
              ☰
            </button>
          </div>

          <EventList events={[]} />

          <div className={styles.sidebarFooter}>
            События загружаются из базы данных
          </div>
        </aside>
      </section>

      <footer className={styles.footer}>
        <span>
          Система работает в штатном режиме
        </span>

        <span className={styles.footerTime}>
          Москва · UTC+3
        </span>
      </footer>
    </main>
  );
}