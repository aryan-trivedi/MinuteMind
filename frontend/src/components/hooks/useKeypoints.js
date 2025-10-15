import endpoints from './endpoints'
import useJobResult from './useJobResult'

export default function useKeypoints(jobId, opts) {
  return useJobResult(endpoints.keypoints, jobId, opts)
}
