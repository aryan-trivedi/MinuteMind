import os
from dotenv import load_dotenv

load_dotenv()

DEEPGRAM_API_KEY = os.getenv("DEEPGRAM_API_KEY")

# Using the user's provided Deepgram usage pattern
try:
    from deepgram import DeepgramClient, PrerecordedOptions
except Exception:
    DeepgramClient = None
    PrerecordedOptions = None


def transcribe_url_with_deepgram(audio_url: str, api_key: str = None):
    """
    Calls Deepgram pretrained transcription for a given presigned audio URL.
    Returns the response JSON/dict or raises.
    """
    api_key = api_key or DEEPGRAM_API_KEY
    if not api_key:
        raise ValueError("Missing Deepgram API key")

    if DeepgramClient is None:
        raise RuntimeError("deepgram SDK not installed or import failed")

    deepgram = DeepgramClient(api_key)

    options = PrerecordedOptions(
        model="nova-3",
        language="en",
        summarize="v2",
        topics=True,
        diarize=True,
    )

    response = deepgram.listen.rest.v("1").transcribe_url({"url": audio_url}, options)
    # The SDK object provides to_json() on response; convert to dict if needed
    try:
        json_resp = response.to_dict() if hasattr(response, "to_dict") else response.to_json()
    except Exception:
        # best-effort: return raw response
        json_resp = response
    return json_resp
