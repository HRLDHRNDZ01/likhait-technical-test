import React, { useState } from "react";
import { Modal, Button, TextField } from "../vibes";
import { createCategory } from "../services/api";

interface AddCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCategoryCreated: (category: { id: number; name: string }) => void;
}

export function AddCategoryModal({ isOpen, onClose, onCategoryCreated }: AddCategoryModalProps) {
  const [name, setName] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Category name is required");
      return;
    }
    setIsSubmitting(true);
    try {
      const category = await createCategory(name.trim());
      onCategoryCreated(category);
      setName("");
      setError(undefined);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create category");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Category">
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <TextField
          label="Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={error}
          fullWidth
          required
        />
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <Button type="submit" variant="primary" disabled={isSubmitting} fullWidth>
            {isSubmitting ? "Adding..." : "Add Category"}
          </Button>
          <Button type="button" variant="secondary" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
        </div>
      </form>
    </Modal>
  );
}