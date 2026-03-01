import { create } from 'zustand'

interface UploadState {
  originalImage: string | null
  originalFile: File | null
  processedImage: string | null
  isProcessing: boolean
  error: string | null
  fileName: string | null
  fileSize: number | null
  setOriginal: (file: File) => void
  setProcessed: (url: string) => void
  setProcessing: (val: boolean) => void
  setError: (err: string | null) => void
  reset: () => void
}

export const useUploadStore = create<UploadState>((set) => ({
  originalImage: null,
  originalFile: null,
  processedImage: null,
  isProcessing: false,
  error: null,
  fileName: null,
  fileSize: null,
  setOriginal: (file) => {
    const url = URL.createObjectURL(file)
    set({
      originalImage: url,
      originalFile: file,
      processedImage: null,
      fileName: file.name,
      fileSize: file.size,
      error: null,
    })
  },
  setProcessed: (url) => set({ processedImage: url, isProcessing: false }),
  setProcessing: (val) => set({ isProcessing: val }),
  setError: (err) => set({ error: err, isProcessing: false }),
  reset: () =>
    set({
      originalImage: null,
      originalFile: null,
      processedImage: null,
      isProcessing: false,
      error: null,
      fileName: null,
      fileSize: null,
    }),
}))
