import endpoints from './endpoints'
import useJobResult from './useJobResult'

export default function useSummary(jobId, opts) {
  return useJobResult(endpoints.summary, jobId, opts)
}
