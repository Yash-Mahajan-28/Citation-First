import { TenderViewer } from "@/components/app/tender-viewer"

export default function TenderViewerPage({ params }: { params: { id: string } }) {
  return <TenderViewer tenderId={params.id} />
}
