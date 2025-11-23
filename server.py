#!/usr/bin/env python3
"""
간단한 HTTP 서버 - 카카오 주소 검색 프로그램 실행용
Python 3.x 필요
"""
import http.server
import socketserver
import webbrowser
import os

PORT = 8000

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # CORS 헤더 추가 (필요한 경우)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        super().end_headers()

def main():
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    
    with socketserver.TCPServer(("", PORT), MyHTTPRequestHandler) as httpd:
        url = f"http://localhost:{PORT}"
        print(f"=" * 50)
        print(f"로컬 서버가 시작되었습니다!")
        print(f"브라우저에서 다음 주소로 접속하세요:")
        print(f"  {url}")
        print(f"=" * 50)
        print(f"서버를 중지하려면 Ctrl+C를 누르세요.")
        print(f"=" * 50)
        
        # 브라우저 자동 열기
        try:
            webbrowser.open(url)
        except:
            pass
        
        httpd.serve_forever()

if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print("\n서버가 종료되었습니다.")

