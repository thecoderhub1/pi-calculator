import { useState, useEffect, useRef } from 'react'
import './App.css'

function App() {
    return (
        <div className="app">
            <BackgroundPattern />
            <Header />
            <main className="main-content">
                <CalculationDisplay />
                <StatsGrid />
                <Controls />
                <InfoSection />
            </main>
            <Footer />
        </div>
    )
}

function BackgroundPattern() {
    return <div className="background-pattern"></div>
}

function Header() {
    return (
        <header className="header">
            <div className="brand">Mathematical Precision</div>
            <div className="title-container">
                <h1 className="title">
                    <span className="title-line title-line-1">22/7</span>
                    <span className="title-line title-line-2">REVEALED</span>
                </h1>
            </div>
            <p className="subtitle">Continuous Computation</p>
        </header>
    )
}

function CalculationDisplay() {
    const [precision, setPrecision] = useState(() => {
        const saved = localStorage.getItem('piCalculatorPrecision')
        return saved ? parseInt(saved, 10) : 14
    })
    const [value, setValue] = useState(() => {
        const saved = localStorage.getItem('piCalculatorValue')
        return saved || '3.14285714285714'
    })
    const [isScrambling, setIsScrambling] = useState(false)
    const isRunningRef = useRef(true)
    const speedRef = useRef(1)

    useEffect(() => {
        const calculate = () => {
            if (!isRunningRef.current) return

            const result = calculate22Over7(precision)
            setValue(result)

            // Save to localStorage
            localStorage.setItem('piCalculatorValue', result)
            localStorage.setItem('piCalculatorPrecision', precision.toString())

            // Trigger scrambling effect every 300 digits
            if (precision > 0 && precision % 300 === 0) {
                setIsScrambling(true)
                setTimeout(() => setIsScrambling(false), 3000)
            }

            // Infinite calculation - no reset
            setPrecision(prev => prev + speedRef.current)
        }

        const interval = setInterval(calculate, Math.max(50, 200 / speedRef.current))
        return () => clearInterval(interval)
    }, [precision])

    // Expose control methods via window for Controls component
    useEffect(() => {
        window.piCalculator = {
            isRunning: () => isRunningRef.current,
            setRunning: (running) => { isRunningRef.current = running },
            getSpeed: () => speedRef.current,
            setSpeed: (speed) => { speedRef.current = speed },
            reset: () => {
                setPrecision(14)
                setValue('3.14285714285714')
                localStorage.removeItem('piCalculatorValue')
                localStorage.removeItem('piCalculatorPrecision')
                localStorage.removeItem('piCalculatorStartTime')
            },
            getPrecision: () => precision,
            getValue: () => value
        }
    }, [precision, value])

    return (
        <section className="calculation-section">
            <div className="calculation-display">
                <div className="value-label">Current Value</div>
                <div className={`value-display ${isScrambling ? 'scrambling' : ''}`}>
                    {isScrambling ? (
                        <ScrambledDigits value={value} />
                    ) : (
                        value
                    )}
                </div>
                <div className="precision-info">
                    Precision: <strong>{precision}</strong> digits
                </div>
            </div>
            {isScrambling && <FloatingDigits value={value} />}
        </section>
    )
}

function ScrambledDigits({ value }) {
    const digits = value.split('')
    return (
        <>
            {digits.map((digit, i) => (
                <span
                    key={i}
                    className="scrambled-digit"
                    style={{
                        animationDelay: `${i * 0.01}s`
                    }}
                >
                    {digit}
                </span>
            ))}
        </>
    )
}

function FloatingDigits({ value }) {
    const digits = value.replace('.', '').split('').slice(0, 50)
    return (
        <div className="floating-digits-container">
            {digits.map((digit, i) => (
                <div
                    key={i}
                    className="floating-digit"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animationDelay: `${i * 0.05}s`,
                        animationDuration: `${3 + Math.random() * 2}s`
                    }}
                >
                    {digit}
                </div>
            ))}
        </div>
    )
}

function StatsGrid() {
    const [stats, setStats] = useState({
        digits: 14,
        runtime: '0s',
        calcSpeed: 0,
        status: 'Active'
    })
    const startTimeRef = useRef(() => {
        const saved = localStorage.getItem('piCalculatorStartTime')
        if (saved) return parseInt(saved, 10)
        const now = Date.now()
        localStorage.setItem('piCalculatorStartTime', now.toString())
        return now
    })
    const calcCountRef = useRef(0)

    useEffect(() => {
        const updateStats = () => {
            const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000)

            let timeString
            const hours = Math.floor(elapsed / 3600)
            const minutes = Math.floor((elapsed % 3600) / 60)
            const seconds = elapsed % 60

            if (hours > 0) {
                timeString = `${hours}h ${minutes}m ${seconds}s`
            } else if (minutes > 0) {
                timeString = `${minutes}m ${seconds}s`
            } else {
                timeString = `${seconds}s`
            }

            const calcPerSec = elapsed > 0 ? Math.floor(calcCountRef.current / elapsed) : 0

            const piCalc = window.piCalculator
            const digits = piCalc ? piCalc.getValue().replace('.', '').length : 14
            const status = piCalc && piCalc.isRunning() ? 'Active' : 'Paused'

            setStats({
                digits,
                runtime: timeString,
                calcSpeed: calcPerSec,
                status
            })

            calcCountRef.current++
        }

        const interval = setInterval(updateStats, 1000)
        return () => clearInterval(interval)
    }, [])

    return (
        <section className="stats-section">
            <div className="stats-grid">
                <div className="stat-card stat-card-purple">
                    <div className="stat-label">Digits Calculated</div>
                    <div className="stat-value">{stats.digits}</div>
                </div>
                <div className="stat-card stat-card-blue">
                    <div className="stat-label">Runtime</div>
                    <div className="stat-value">{stats.runtime}</div>
                </div>
                <div className="stat-card stat-card-pink">
                    <div className="stat-label">Calculations/sec</div>
                    <div className="stat-value">{stats.calcSpeed}</div>
                </div>
                <div className="stat-card stat-card-orange">
                    <div className="stat-label">Status</div>
                    <div className={`stat-value ${stats.status === 'Active' ? 'status-active' : 'status-paused'}`}>
                        {stats.status}
                    </div>
                </div>
            </div>
        </section>
    )
}

function Controls() {
    const [isPaused, setIsPaused] = useState(false)
    const [speedIndex, setSpeedIndex] = useState(0)
    const speeds = [1, 2, 5, 10]

    const handlePause = () => {
        const piCalc = window.piCalculator
        if (piCalc) {
            const newState = !piCalc.isRunning()
            piCalc.setRunning(newState)
            setIsPaused(!newState)
        }
    }

    const handleReset = () => {
        const piCalc = window.piCalculator
        if (piCalc) {
            piCalc.reset()
            setSpeedIndex(0)
            piCalc.setSpeed(speeds[0])
        }
    }

    const handleSpeed = () => {
        const newIndex = (speedIndex + 1) % speeds.length
        setSpeedIndex(newIndex)
        const piCalc = window.piCalculator
        if (piCalc) {
            piCalc.setSpeed(speeds[newIndex])
        }
    }

    return (
        <section className="controls-section">
            <div className="controls">
                <button className="btn btn-primary" onClick={handlePause}>
                    <span>{isPaused ? 'Resume' : 'Pause'}</span>
                </button>
                <button className="btn" onClick={handleReset}>
                    <span>Reset</span>
                </button>
                <button className="btn" onClick={handleSpeed}>
                    <span>Speed: {speeds[speedIndex]}x</span>
                </button>
            </div>
        </section>
    )
}

function InfoSection() {
    return (
        <section className="info-section">
            <h2 className="info-title">About This Calculator</h2>
            <p className="info-text">
                This application continuously calculates the value of <strong>22/7</strong>, a famous
                rational approximation of π (pi). Watch as the precision increases in real-time,
                revealing more decimal places with each calculation cycle.
            </p>
            <div className="formula-breakdown">
                <div className="breakdown-item">
                    <span className="breakdown-label">Fraction:</span>
                    <span className="breakdown-value">22 ÷ 7</span>
                </div>
                <div className="breakdown-item">
                    <span className="breakdown-label">Decimal:</span>
                    <span className="breakdown-value">3.142857142857...</span>
                </div>
                <div className="breakdown-item">
                    <span className="breakdown-label">Repeating Pattern:</span>
                    <span className="breakdown-value">142857</span>
                </div>
            </div>
        </section>
    )
}

function Footer() {
    return (
        <footer className="footer">
            <p className="footer-text">Deployed on Vercel • Built with React</p>
        </footer>
    )
}

// Calculation helper function
function calculate22Over7(precision) {
    const numerator = 22
    const denominator = 7

    let result = Math.floor(numerator / denominator).toString() + '.'
    let remainder = numerator % denominator

    for (let i = 0; i < precision; i++) {
        remainder *= 10
        const digit = Math.floor(remainder / denominator)
        result += digit
        remainder = remainder % denominator
    }

    return result
}

export default App
