import os
import re
import sys

# Force UTF-8 stdout if needed
if sys.stdout.encoding != 'utf-8':
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:
        pass

def test_portal():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    
    # 1. Verify files exist
    required_files = ['index.html', 'styles.css', 'phones-data.js', 'app.js', 'server.py']
    for f in required_files:
        path = os.path.join(base_dir, f)
        assert os.path.exists(path), f"Missing required file: {f}"
        print(f"[OK] Found {f} ({os.path.getsize(path)} bytes)")

    # 2. Check HTML references
    with open(os.path.join(base_dir, 'index.html'), 'r', encoding='utf-8') as html_file:
        html_content = html_file.read()
        assert 'styles.css' in html_content
        assert 'phones-data.js' in html_content
        assert 'app.js' in html_content
        print("[OK] index.html references all assets correctly")

    # 3. Check JavaScript phone data
    with open(os.path.join(base_dir, 'phones-data.js'), 'r', encoding='utf-8') as js_file:
        js_content = js_file.read()
        assert 'const PHONES_DATABASE =' in js_content
        phone_count = len(re.findall(r'id:\s*["\']', js_content))
        print(f"[OK] phones-data.js contains {phone_count} smartphone entries")
        assert phone_count >= 20, "Should have at least 20 smartphones"

    print("\nALL AUTOMATED TESTS PASSED SUCCESSFULLY!")

if __name__ == '__main__':
    test_portal()
