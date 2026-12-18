# NYC Cycling Network Intelligence & Data Quality
## Independent public-data project (not yet implemented)

### Objective
Develop a repeatable workflow to examine the bicycle-facility inventory, document quality issues, visualize facility types, and generate useful, verifiable reporting for planners. This is not an official NYC DOT product.

## Phase 1: Data inventory and QA
1. Open the NYC Bike Routes dataset: https://data.cityofnewyork.us/d/mzxg-pwib
2. Read the metadata and data dictionary. It contains current and historical facility records; a line record is not necessarily a unique physical route or current network segment. Establish the appropriate active-record rule from the dictionary before estimating current network length.
3. Obtain GeoJSON/shapefile from the dataset's Export interface or use the Socrata API. Record dataset ID, acquisition date, version/refresh date, field definitions, and filter choices.
4. Load the data in ArcGIS Pro and Python/GeoPandas. Check CRS, missing/empty/invalid geometries, duplicate records, null facility attributes and network connectivity. Do not collapse historic or directional records without documented rules.
5. Reproject to a suitable local projected CRS (e.g. EPSG:2263, US survey feet), and document the calculation method before converting length to miles. Distinguish route mileage from summed facility-record mileage and directional lane miles.

## Phase 2: Enrichment
- Street Centerline: https://data.cityofnewyork.us/d/inkn-q76z
- Bicycle and Pedestrian Counts: https://data.cityofnewyork.us/d/ct66-47at
- Join centerline records using a documented shared identifier if available, otherwise assess spatial join quality and mismatched records.
- Counts are point-specific and may contain sensor outages. Use recent complete periods, and report missing observations; don't generalize local counts to citywide travel.
- Add borough or community district boundaries if needed and cite the relevant source.

## Phase 3: Publish a map and reporting dashboard
- Map layers by facility type, borough, and active/historic status (if supported).
- Show data quality indicators, coverage and metadata; permit filtering by facility type and geography.
- Provide downloads of aggregated, validated results and a source/refresh note.
- Tools: Python, GeoPandas, optionally DuckDB/SQL, ArcGIS Pro and Folium or Leaflet for a static HTML map. Use Power BI only if it improves the report.
- Clearly explain assumptions, spatial matching quality and scope limitations. Do not infer causal safety conclusions from descriptive data.

## Deliverables
- README.md with objective and reproducibility instructions
- scripts/ with the download, validation and aggregation pipeline
- data inventory and QA report, with input data manifest
- interactive HTML map or dashboard plus 2–3 verified screenshots
- short project case study: question, approach, result, practical value, limitations

## Suggested first working session
Download the official Bike Routes dataset and its dictionary. Inspect the real schema, devise the active-record and duplicate rules, then make the first map. This is the fastest path to credible evidence before building the broader dashboard.
