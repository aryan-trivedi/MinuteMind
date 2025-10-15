import endpoints from './endpoints'
import useJobResult from './useJobResult'

export default function useTranscript(jobId, opts) {
  return useJobResult(endpoints.transcript, jobId, opts)
}
