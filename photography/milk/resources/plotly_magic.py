import plotly.express as px
import plotly.io as pio
import geopandas as gpd

pio.templates.default = "plotly_dark"

emerald = '#00d492'
dark_emerald = '#007a55'
bg_black = '#030712'
emerald_scale = ["#E6FFF7", "#B8FFE8", "#8AFFDA", "#5CFFCB", "#2EFFBD", "#00FFAE", "#00D492", "#00A370", "#007550", "#004731", "#001A11"]

trad_color = "#af58ff"
sport_color = emerald

geo_df = gpd.read_file("photography/milk/resources/milk-locs.csv")

fig = px.scatter_map(geo_df,
    lat='Latitude',
    lon='Longitude',
    center=dict(lat=35.96466, lon=-79.00028), zoom=11,
    map_style="carto-darkmatter",
    hover_data=dict(
        Latitude=False,
        Longitude=False,
        PhotoID=False,
        Camera=True,
        Date=True
    ),
    # size=4,
    color_discrete_sequence=[emerald]
)

fig.update_layout(
    plot_bgcolor=bg_black,
    paper_bgcolor=bg_black,
    margin=dict(l=0, r=0, t=0, b=0)
)

config = {
    'scrollZoom': True,
    'displaylogo': False,
    'displayModeBar': False,
    'modeBarButtonsToRemove': ['select', 'lasso', 'pan', 'toImage']
}

# fig.show(config=config)

pio.write_html(fig, f'photography/milk/resources/milk-locs.html', include_plotlyjs='cdn', config=config)