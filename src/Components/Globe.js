import React, { useRef, useEffect, useState } from 'react';
import * as d3 from 'd3';
import * as topojson from 'topojson-client';

const config = {
    rotationDelay: 0,
    scaleFactor: 0.75,
    degPerSec: 6,
    angles: { x: -100, y: -20, z: 0 },
    colors: {
        water: 'rgba(206, 141, 192, 0.8)',
        land: '#B65DBC',
        highlight: '#5D1B5D',
        hover: '#fff',
        text: '#B65DBC',
    },
    highlightedCountries: [
        'Singapore',
        'Malaysia',
        'Indonesia',
        'Philippines',
        'Egypt',
        'Sri Lanka',
        'Kuwait',
        'Oman',
        'Algeria',
        'India',
        'Morocco',
    ],
};

const Globe = () => {
    const canvasRef = useRef(null);
    const labelRef = useRef(null);
    const containerRef = useRef(null); // Add ref for .glob-canvas
    const [countryName, setCountryName] = useState('');
    const stateRef = useRef({
        currentCountry: null,
        lastTime: d3.now(),
        degPerMs: config.degPerSec / 1000,
        isDragging: false,
        startX: 0,
        startY: 0,
        highlighted: [],
    });
    const autorotateRef = useRef(null);

    const projection = d3.geoOrthographic().precision(0.1);
    let land, countries, countryList;
    let path;

    const setAngles = () => {
        const rotation = projection.rotate();
        rotation[0] = config.angles.x;
        rotation[1] = config.angles.y;
        rotation[2] = config.angles.z;
        projection.rotate(rotation);
    };

    const scale = () => {
        if (!canvasRef.current || !containerRef.current) return;
        const context = canvasRef.current.getContext('2d');
        // Get the size of the parent container
        const width = containerRef.current.clientWidth;
        const height = containerRef.current.clientHeight;
        canvasRef.current.width = width;
        canvasRef.current.height = height;
        projection
            .scale(Math.min(width, height) / 2)
            .translate([width / 2, height / 2]);
        path.context(context);
        render(context);
    };

    const startRotation = (delay) => {
        if (autorotateRef.current) autorotateRef.current.stop();
        autorotateRef.current = d3.timer((elapsed) => rotate(elapsed), delay || 0);
    };

    const dragstarted = (event) => {
        stateRef.current.isDragging = true;
        stateRef.current.startX = event.x;
        stateRef.current.startY = event.y;
        if (autorotateRef.current) autorotateRef.current.stop();
    };

    const dragged = (event) => {
        if (!stateRef.current.isDragging || !canvasRef.current) return;
        const sensitivity = 0.25;
        const dx = (event.x - stateRef.current.startX) * sensitivity;
        const dy = (event.y - stateRef.current.startY) * sensitivity;
        stateRef.current.startX = event.x;
        stateRef.current.startY = event.y;
        const rotation = projection.rotate();
        rotation[0] += dx;
        rotation[1] -= dy;
        projection.rotate(rotation);
        render(canvasRef.current.getContext('2d'));
    };

    const dragended = () => {
        stateRef.current.isDragging = false;
        startRotation(config.rotationDelay);
    };

    const fill = (obj, color, context) => {
        context.beginPath();
        path(obj);
        context.fillStyle = color;
        context.fill();
    };

    const render = (context) => {
        if (!context) return;
        const width = canvasRef.current.width;
        const height = canvasRef.current.height;

        // Gradient background like SVG
        const gradient = context.createLinearGradient(0, 0, width, height);
        gradient.addColorStop(0, '#FFF');
        gradient.addColorStop(0.5, '#FFF');
        gradient.addColorStop(1, '#FFF');

        context.fillStyle = gradient;
        context.fillRect(0, 0, width, height);

        // Water and land
        fill({ type: 'Sphere' }, config.colors.water, context);
        if (land) fill(land, config.colors.land, context);

        // Highlighted countries
        if (stateRef.current.highlighted?.length) {
            stateRef.current.highlighted.forEach((country) => {
                fill(country, config.colors.highlight, context);
            });
        }

        // Hovered country
        if (stateRef.current.currentCountry) {
            const isHighlighted = stateRef.current.highlighted?.some(
                (c) => c.id === stateRef.current.currentCountry.id
            );
            labelRef.current.style.color = isHighlighted
                ? config.colors.highlight
                : config.colors.text;
            fill(stateRef.current.currentCountry, config.colors.hover, context);
        }
    };

    const rotate = (elapsed) => {
        if (!canvasRef.current) return;
        const context = canvasRef.current.getContext('2d');
        const now = d3.now();
        const diff = now - stateRef.current.lastTime;
        if (diff < elapsed) {
            const rotation = projection.rotate();
            rotation[0] += diff * stateRef.current.degPerMs;
            projection.rotate(rotation);
            render(context);
        }
        stateRef.current.lastTime = now;
    };

    const loadData = async () => {
        const world = await d3.json('https://unpkg.com/world-atlas@2.0.2/countries-110m.json');
        let countryNames = await d3.tsv(
            'https://gist.githubusercontent.com/mbostock/4090846/raw/07e73f3c2d21558489604a0bc434b3a5cf41a867/world-country-names.tsv'
        );
        countryNames[110].name = 'Palestine';
        land = topojson.feature(world, world.objects.land);
        countries = topojson.feature(world, world.objects.countries);
        countryList = countryNames;

        stateRef.current.highlighted = countries.features.filter((country) => {
            const match = countryList.find(
                (c) => parseInt(c.id, 10) === parseInt(country.id, 10)
            );
            return config.highlightedCountries.includes(match?.name);
        });

        scale();
        startRotation(config.rotationDelay);
    };

    const getCountry = (event) => {
        if (!canvasRef.current || !countries) return null;
        let pos;
        if (event.touches && event.touches.length > 0) {
            const touch = event.touches[0];
            pos = projection.invert(
                d3.pointer(
                    { clientX: touch.clientX, clientY: touch.clientY },
                    canvasRef.current
                )
            );
        } else {
            pos = projection.invert(d3.pointer(event, canvasRef.current));
        }
        return countries.features.find((f) =>
            f.geometry.coordinates.find((c1) =>
                d3.polygonContains(c1, pos) || c1.some((c2) => d3.polygonContains(c2, pos))
            )
        );
    };

    const mousemove = (event) => {
        const country = getCountry(event);
        if (!country) {
            if (stateRef.current.currentCountry) {
                setCountryName('');
                stateRef.current.currentCountry = null;
                if (canvasRef.current) render(canvasRef.current.getContext('2d'));
            }
            return;
        }
        if (country === stateRef.current.currentCountry) return;
        stateRef.current.currentCountry = country;
        if (canvasRef.current) render(canvasRef.current.getContext('2d'));
        const name = countryList.find((c) => parseInt(c.id) === parseInt(country.id))?.name || '';
        setCountryName(name);
    };

    useEffect(() => {
        if (!canvasRef.current) return;
        setAngles();
        path = d3.geoPath(projection).context(canvasRef.current.getContext('2d'));
        const canvas = d3.select(canvasRef.current);
        canvas
            .call(
                d3
                    .drag()
                    .on('start', dragstarted)
                    .on('drag', dragged)
                    .on('end', dragended)
            );
        const handleMouseMove = (event) => mousemove(event);
        const handleTouchMove = (event) => mousemove(event);

        canvasRef.current.addEventListener('mousemove', handleMouseMove);
        canvasRef.current.addEventListener('touchmove', handleTouchMove);

        loadData();

        const handleResize = () => scale();
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            if (autorotateRef.current) autorotateRef.current.stop();
            if (canvasRef.current) {
                canvasRef.current.removeEventListener('mousemove', handleMouseMove);
                canvasRef.current.removeEventListener('touchmove', handleTouchMove);
            }
        };
    }, []);

    return (
        <>
            <div className='glob-canvas' ref={containerRef} >
                <div
                    ref={labelRef}
                    style={{
                        fontFamily: 'Courier, monospace',
                        color: config.colors.text,
                        height: '10px',
                        marginBottom: '30px',
                        textAlign: 'center',
                    }}
                >
                    {countryName}
                </div>
                <canvas
                    ref={canvasRef}
                    // Remove width/height props, let JS set them
                    className='canva-ref'
                    style={{ cursor: 'move', color: 'white', display: 'block' , marginBottom: '15px'}}
                />
            </div>
        </>
    );
};

export default Globe;