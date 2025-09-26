"""Tests for caption generator."""

def test_format_timestamp():
    from caption_generator import format_timestamp
    assert format_timestamp(0.0) == "00:00:00,000"
    assert format_timestamp(61.5) == "00:01:01,500"
    assert format_timestamp(3661.123) == "01:01:01,123"

def test_captions_to_srt():
    from caption_generator import captions_to_srt
    captions = [
        {"start": 0.0, "end": 1.5, "text": "Hello"},
        {"start": 1.5, "end": 3.0, "text": "World"},
    ]
    srt = captions_to_srt(captions)
    assert "1" in srt
    assert "Hello" in srt
    assert "World" in srt

if __name__ == "__main__":
    test_format_timestamp()
    test_captions_to_srt()
    print("All caption tests passed")
