"use client";

import { useState } from "react";
import styles from "./EventDialog.module.css";

type EventDialogProps = {
  address: string;
  onClose: () => void;
  onPublish: (data: {
    title: string;
    description: string;
  }) => void;
};

export default function EventDialog({
  address,
  onClose,
  onPublish,
}: EventDialogProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim()) {
      return;
    }

    onPublish({
      title: title.trim(),
      description: description.trim(),
    });
  }

  return (
    <aside className={styles.dialog}>
      <div className={styles.header}>
        <div>
          <span className={styles.label}>НОВОЕ СОБЫТИЕ</span>

          <h2 className={styles.title}>Добавить событие</h2>
        </div>

        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
        >
          ×
        </button>
      </div>

      <form
        className={styles.form}
        onSubmit={handleSubmit}
      >
        <div className={styles.address}>
          <span className={styles.fieldLabel}>
            МЕСТО
          </span>

          <span className={styles.addressValue}>
            {address || "Определение адреса..."}
          </span>
        </div>

        <label className={styles.field}>
          <span className={styles.fieldLabel}>
            НАЗВАНИЕ СОБЫТИЯ
          </span>

          <input
            type="text"
            value={title}
            onChange={(event) =>
              setTitle(event.target.value)
            }
            placeholder="Например: ПОСТ ДПС"
            className={styles.input}
          />
        </label>

        <label className={styles.field}>
          <span className={styles.fieldLabel}>
            ФОТОГРАФИЯ
          </span>

          <div className={styles.upload}>
            <span>Добавить фотографию</span>

            <input
              type="file"
              accept="image/*"
              className={styles.fileInput}
            />
          </div>
        </label>

        <label
          className={`${styles.field} ${styles.descriptionField}`}
        >
          <span className={styles.fieldLabel}>
            ОПИСАНИЕ
          </span>

          <textarea
            value={description}
            onChange={(event) =>
              setDescription(event.target.value)
            }
            placeholder="Опишите наблюдаемое событие..."
            className={styles.textarea}
          />
        </label>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.cancelButton}
            onClick={onClose}
          >
            Закрыть
          </button>

          <button
            type="submit"
            className={styles.publishButton}
          >
            Опубликовать
          </button>
        </div>
      </form>
    </aside>
  );
}