var wms_layers = [];

var lyr_GemeindeinformationenAV_0 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://wms.geo.admin.ch/",
                              attributions: ' ',
                              params: {
                                "LAYERS": "ch.swisstopo-vd.geometa-gemeinde",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Gemeindeinformationen - AV',
                            popuplayertitle: 'Gemeindeinformationen - AV',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_GemeindeinformationenAV_0, 0]);
var lyr_Landeskarte110000farbig_1 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://wms.geo.admin.ch/",
                              attributions: ' ',
                              params: {
                                "LAYERS": "ch.swisstopo.landeskarte-farbe-10",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'Landeskarte 1:10`000 (farbig)',
                            popuplayertitle: 'Landeskarte 1:10`000 (farbig)',
                            type: '',
                            opacity: 0.699000,
                            
                            
                          });
              wms_layers.push([lyr_Landeskarte110000farbig_1, 0]);
var format_HiergefundenMoose_2 = new ol.format.GeoJSON();
var features_HiergefundenMoose_2 = format_HiergefundenMoose_2.readFeatures(json_HiergefundenMoose_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HiergefundenMoose_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HiergefundenMoose_2.addFeatures(features_HiergefundenMoose_2);
cluster_HiergefundenMoose_2 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_HiergefundenMoose_2
});
var lyr_HiergefundenMoose_2 = new ol.layer.Vector({
                declutter: false,
                source:cluster_HiergefundenMoose_2, 
                style: style_HiergefundenMoose_2,
                popuplayertitle: 'Hier gefunden (Moose)',
                interactive: true,
                title: '<img src="styles/legend/HiergefundenMoose_2.png" /> Hier gefunden (Moose)'
            });

lyr_GemeindeinformationenAV_0.setVisible(true);lyr_Landeskarte110000farbig_1.setVisible(true);lyr_HiergefundenMoose_2.setVisible(true);
var layersList = [lyr_GemeindeinformationenAV_0,lyr_Landeskarte110000farbig_1,lyr_HiergefundenMoose_2];
lyr_HiergefundenMoose_2.set('fieldAliases', {'Trivialnamen': 'Trivialnamen', 'Lat. Name': 'Lat. Name', 'Familie': 'Familie', 'Status': 'Status', 'latitude': 'latitude', 'longitude': 'longitude', });
lyr_HiergefundenMoose_2.set('fieldImages', {'Trivialnamen': 'TextEdit', 'Lat. Name': 'TextEdit', 'Familie': 'TextEdit', 'Status': 'TextEdit', 'latitude': 'TextEdit', 'longitude': 'TextEdit', });
lyr_HiergefundenMoose_2.set('fieldLabels', {'Trivialnamen': 'inline label - always visible', 'Lat. Name': 'inline label - always visible', 'Familie': 'hidden field', 'Status': 'hidden field', 'latitude': 'hidden field', 'longitude': 'hidden field', });
lyr_HiergefundenMoose_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});