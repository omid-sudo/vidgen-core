"""Basic smoke tests for the job processor."""

def test_safe_json_parse():
    from utils import safe_json_parse
    assert safe_json_parse('{"a": 1}') == {"a": 1}
    assert safe_json_parse("invalid") is None
    assert safe_json_parse("invalid", {}) == {}

def test_config_validation():
    import os
    os.environ["SQS_QUEUE_URL"] = "https://test"
    os.environ["FAL_KEY"] = "test-key"
    from config import validate
    validate()

if __name__ == "__main__":
    test_safe_json_parse()
    test_config_validation()
    print("All tests passed")
