var wms_layers = [];


        var lyr_EsriImagery_0 = new ol.layer.Tile({
            'title': 'Satellite imagery',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: 'Imagery &copy; <a href="https://www.esri.com/">Esri</a>, Maxar, Earthstar Geographics, and the GIS User Community',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
                maxZoom: 19
            })
        });

var format_Accesstracksv384_5 = new ol.format.GeoJSON();
var features_Accesstracksv384_5 = format_Accesstracksv384_5.readFeatures(json_Accesstracksv384_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Accesstracksv384_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Accesstracksv384_5.addFeatures(features_Accesstracksv384_5);
var lyr_Accesstracksv384_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Accesstracksv384_5, 
                style: style_Accesstracksv384_5,
                popuplayertitle: 'Access tracks',
                interactive: true,
                title: '<img src="styles/legend/Accesstracksv384_5.png" /> Access tracks'
            });

var format_ScopingTurbinelayoutv38_6 = new ol.format.GeoJSON();
var features_ScopingTurbinelayoutv38_6 = format_ScopingTurbinelayoutv38_6.readFeatures(json_ScopingTurbinelayoutv38_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ScopingTurbinelayoutv38_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ScopingTurbinelayoutv38_6.addFeatures(features_ScopingTurbinelayoutv38_6);
var lyr_ScopingTurbinelayoutv38_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ScopingTurbinelayoutv38_6, 
                style: style_ScopingTurbinelayoutv38_6,
                popuplayertitle: 'Wind turbines',
                interactive: true,
                title: '<img src="styles/legend/ScopingTurbinelayoutv38_6.png" /> Wind turbines'
            });

var format_ProjectBoundaryv18_7 = new ol.format.GeoJSON();
var features_ProjectBoundaryv18_7 = format_ProjectBoundaryv18_7.readFeatures(json_ProjectBoundaryv18_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ProjectBoundaryv18_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ProjectBoundaryv18_7.addFeatures(features_ProjectBoundaryv18_7);
var lyr_ProjectBoundaryv18_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ProjectBoundaryv18_7, 
                style: style_ProjectBoundaryv18_7,
                popuplayertitle: 'Project boundary',
                interactive: true,
                title: '<img src="styles/legend/ProjectBoundaryv18_7.png" /> Project boundary'
            });

var format_SiteAccessPoint_8 = new ol.format.GeoJSON();
var features_SiteAccessPoint_8 = format_SiteAccessPoint_8.readFeatures(json_SiteAccessPoint_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SiteAccessPoint_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SiteAccessPoint_8.addFeatures(features_SiteAccessPoint_8);
var lyr_SiteAccessPoint_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SiteAccessPoint_8, 
                style: style_SiteAccessPoint_8,
                popuplayertitle: 'Site access points',
                interactive: true,
                title: '<img src="styles/legend/SiteAccessPoint_8.png" /> Site access points'
            });

var format_SubstationAreaOptions_1 = new ol.format.GeoJSON();
var features_SubstationAreaOptions_1 = format_SubstationAreaOptions_1.readFeatures(json_SubstationAreaOptions_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SubstationAreaOptions_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SubstationAreaOptions_1.addFeatures(features_SubstationAreaOptions_1);
var lyr_SubstationAreaOptions_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SubstationAreaOptions_1, 
                style: style_SubstationAreaOptions_1,
                popuplayertitle: 'Substation area options',
                interactive: true,
                title: '<img src="styles/legend/SubstationAreaOptions_1.png" /> Substation area options'
            });

var format_CompoundLaydownOptions_2 = new ol.format.GeoJSON();
var features_CompoundLaydownOptions_2 = format_CompoundLaydownOptions_2.readFeatures(json_CompoundLaydownOptions_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CompoundLaydownOptions_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CompoundLaydownOptions_2.addFeatures(features_CompoundLaydownOptions_2);
var lyr_CompoundLaydownOptions_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CompoundLaydownOptions_2, 
                style: style_CompoundLaydownOptions_2,
                popuplayertitle: 'Compound / laydown area options',
                interactive: true,
                title: '<img src="styles/legend/CompoundLaydownOptions_2.png" /> Compound / laydown area options'
            });

var format_PotentialQuarryArea_3 = new ol.format.GeoJSON();
var features_PotentialQuarryArea_3 = format_PotentialQuarryArea_3.readFeatures(json_PotentialQuarryArea_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PotentialQuarryArea_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PotentialQuarryArea_3.addFeatures(features_PotentialQuarryArea_3);
var lyr_PotentialQuarryArea_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PotentialQuarryArea_3, 
                style: style_PotentialQuarryArea_3,
                popuplayertitle: 'Potential quarry area',
                interactive: true,
                title: '<img src="styles/legend/PotentialQuarryArea_3.png" /> Potential quarry area'
            });

lyr_EsriImagery_0.setVisible(true);lyr_ProjectBoundaryv18_7.setVisible(true);lyr_Accesstracksv384_5.setVisible(true);lyr_PotentialQuarryArea_3.setVisible(true);lyr_CompoundLaydownOptions_2.setVisible(true);lyr_SubstationAreaOptions_1.setVisible(true);lyr_ScopingTurbinelayoutv38_6.setVisible(true);lyr_SiteAccessPoint_8.setVisible(true);
var layersList = [lyr_EsriImagery_0,lyr_ProjectBoundaryv18_7,lyr_Accesstracksv384_5,lyr_PotentialQuarryArea_3,lyr_CompoundLaydownOptions_2,lyr_SubstationAreaOptions_1,lyr_ScopingTurbinelayoutv38_6,lyr_SiteAccessPoint_8];
lyr_ProjectBoundaryv18_7.set('fieldAliases', {'Feature': 'Feature'});
lyr_ProjectBoundaryv18_7.set('fieldImages', {'Feature': ''});
lyr_ProjectBoundaryv18_7.set('fieldLabels', {'Feature': 'inline label - visible with data'});
lyr_Accesstracksv384_5.set('fieldAliases', {'Track type': 'Track type'});
lyr_Accesstracksv384_5.set('fieldImages', {'Track type': ''});
lyr_Accesstracksv384_5.set('fieldLabels', {'Track type': 'inline label - visible with data'});
lyr_PotentialQuarryArea_3.set('fieldAliases', {'Option': 'Option', 'Note': 'Note'});
lyr_PotentialQuarryArea_3.set('fieldImages', {'Option': '', 'Note': ''});
lyr_PotentialQuarryArea_3.set('fieldLabels', {'Option': 'no label', 'Note': 'no label'});
lyr_CompoundLaydownOptions_2.set('fieldAliases', {'Option': 'Option', 'Note': 'Note'});
lyr_CompoundLaydownOptions_2.set('fieldImages', {'Option': '', 'Note': ''});
lyr_CompoundLaydownOptions_2.set('fieldLabels', {'Option': 'no label', 'Note': 'no label'});
lyr_SubstationAreaOptions_1.set('fieldAliases', {'Option': 'Option', 'Note': 'Note'});
lyr_SubstationAreaOptions_1.set('fieldImages', {'Option': '', 'Note': ''});
lyr_SubstationAreaOptions_1.set('fieldLabels', {'Option': 'no label', 'Note': 'no label'});
lyr_ScopingTurbinelayoutv38_6.set('fieldAliases', {'Turbine': 'Turbine'});
lyr_ScopingTurbinelayoutv38_6.set('fieldImages', {'Turbine': ''});
lyr_ScopingTurbinelayoutv38_6.set('fieldLabels', {'Turbine': 'inline label - visible with data'});
lyr_SiteAccessPoint_8.set('fieldAliases', {'Description': 'Description'});
lyr_SiteAccessPoint_8.set('fieldImages', {'Description': ''});
lyr_SiteAccessPoint_8.set('fieldLabels', {'Description': 'inline label - visible with data'});
