# 경기도 3D 인구 지도

경기도 31개 시·군의 주민등록인구를 3D로 보여 주는 웹 지도입니다. Three.js로 만들었고, `index.html` 한 파일에 라이브러리와 데이터가 모두 들어 있어 인터넷 없이 더블클릭만으로 열립니다.

**사이트:** https://cdsassj00.github.io/gyeonggi-3d-map/

## 기능

- **보기 전환**: 인구 / 인구밀도(로그 스케일) / 평면. 높이와 색 진하기가 선택한 통계를 나타냅니다.
- **시·군 정보 카드**: 클릭하면 인구, 도내 비중, 남녀 인구, 인구밀도, 면적, 순위, 성비를 보여 주고 카메라가 이동합니다.
- **순위 목록**: 오른쪽 패널에서 순위대로 보고 바로 선택할 수 있습니다.
- 마우스 드래그로 회전, 우클릭 드래그로 이동, 휠로 확대합니다.

## 데이터

| 항목 | 출처 | 기준 |
| --- | --- | --- |
| 인구(총·남·여) | 국가통계포털(KOSIS) 「[행정구역(시군구)별 성별 인구수](https://kosis.kr/statHtml/statHtml.do?orgId=101&tblId=DT_1B040A3)」 | 2026년 11월 |
| 시군구 경계 | 통계청, [southkorea-maps](https://github.com/southkorea/southkorea-maps) | 2013년 |

- 면적과 인구밀도는 단순화한 경계선으로 계산한 **추정값**입니다.
- 경계가 2013년 기준이라 이후 신설된 일반구(예: 화성시의 구)는 지도에 나오지 않습니다. 인구는 시·군 단위로 표시합니다.

## 직접 빌드하기

```bash
npm install
npm run build   # src/template.html + data/*.json → index.html
```

| 경로 | 내용 |
| --- | --- |
| `src/template.html` | 화면·스타일·지도 코드 |
| `data/boundaries.json` | 경기도 시군구 경계 (경위도) |
| `data/population.json` | 시·군별 인구 |
| `build.js` | three.js와 데이터를 묶어 `index.html` 생성 |

인구를 새 달 값으로 바꾸려면 `data/population.json`을 수정한 뒤 다시 빌드하면 됩니다.
