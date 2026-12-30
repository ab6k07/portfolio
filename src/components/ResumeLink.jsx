import { ArrowRight } from 'lucide-react'

export default function ResumeLink() {
  return (
    <div className="mt-4 flex items-center gap-2">
      <a
        href="/abhishek-maurya-resume.pdf"
        download
        target="_blank"
        rel="noopener noreferrer"
        className="soft-link text-sm font-medium"
      >
        Resume <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  )
}
