'use client';

import React, { useState } from 'react';
import styles from './GrowthDashboard.module.css';

export function GrowthDashboard() {
  const [activeTab, setActiveTab] = useState<'seo' | 'marketing'>('seo');
  const [monthlySpend, setMonthlySpend] = useState(15000);
  const [avgTicket, setAvgTicket] = useState(1200);

  // Growth Simulator Calculations
  const calculatedTraffic = Math.round((monthlySpend / 1.45) * 1.8);
  const calculatedQualifiedLeads = Math.round(calculatedTraffic * 0.038);
  const calculatedPipeline = Math.round(calculatedQualifiedLeads * 0.22 * avgTicket);
  const calculatedEstimatedRoas = (calculatedPipeline / monthlySpend).toFixed(1);

  return (
    <div className={styles.dashboardContainer}>
      <div className={styles.topBar}>
        <div>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--color-wheat)', fontWeight: 700 }}>
            Live Performance Engine
          </span>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', marginTop: '4px' }}>
            {activeTab === 'seo' ? 'Organic Authority & Search Architecture' : 'Omnichannel Paid Acquisition & Attribution'}
          </h3>
        </div>
        <div className={styles.metricBadgeGroup}>
          <button
            type="button"
            className={`${styles.tabBtn} ${activeTab === 'seo' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('seo')}
          >
            Technical SEO Hub
          </button>
          <button
            type="button"
            className={`${styles.tabBtn} ${activeTab === 'marketing' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('marketing')}
          >
            Paid Media & CRO Hub
          </button>
        </div>
      </div>

      {/* Real-time Simulated Core Metrics */}
      <div className={styles.statsGrid}>
        {activeTab === 'seo' ? (
          <>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Core Web Vitals LCP</div>
              <div className={styles.statValue}>0.68s</div>
              <div className={styles.statNote}>Sub-second Next.js SSR rendering</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Top 3 Commercial Terms</div>
              <div className={styles.statValue}>310+</div>
              <div className={styles.statNote}>[DEMO METRIC: High-intent BOFU clusters]</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Entity Schema Depth</div>
              <div className={styles.statValue}>100%</div>
              <div className={styles.statNote}>JSON-LD Graph + LLM Citation ready</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Organic Pipeline YoY</div>
              <div className={styles.statValue}>+240%</div>
              <div className={styles.statNote}>[DEMO METRIC: Qualified demo volume]</div>
            </div>
          </>
        ) : (
          <>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Blended ROAS Target</div>
              <div className={styles.statValue}>4.2x</div>
              <div className={styles.statNote}>[DEMO METRIC: Meta + Google + LinkedIn]</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Weekly Creative Tests</div>
              <div className={styles.statValue}>15-20</div>
              <div className={styles.statNote}>Iterative video hook variations</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Attribution Accuracy</div>
              <div className={styles.statValue}>98.4%</div>
              <div className={styles.statNote}>Server-Side CAPI + first-party events</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>Average CAC Reduction</div>
              <div className={styles.statValue}>-38%</div>
              <div className={styles.statNote}>[DEMO METRIC: High-scale campaigns]</div>
            </div>
          </>
        )}
      </div>

      {/* Interactive Growth Simulator */}
      <div className={styles.simulatorPanel}>
        <div className={styles.simulatorHeading}>
          Growth Velocity Calculator
        </div>
        <p style={{ fontSize: '0.9rem', opacity: 0.8, marginBottom: '20px' }}>
          Simulate projected monthly customer acquisition economics based on our direct-response creative and attribution model.
        </p>

        <div className={styles.sliderRow}>
          <div className={styles.sliderHeader}>
            <span>Target Monthly Media Budget</span>
            <span style={{ color: 'var(--color-wheat)', fontFamily: 'var(--font-display)' }}>
              ${monthlySpend.toLocaleString()} / mo
            </span>
          </div>
          <input
            type="range"
            min={5000}
            max={100000}
            step={2500}
            value={monthlySpend}
            onChange={(e) => setMonthlySpend(Number(e.target.value))}
            className={styles.rangeInput}
            aria-label="Monthly Media Budget Slider"
          />
        </div>

        <div className={styles.sliderRow}>
          <div className={styles.sliderHeader}>
            <span>Average Customer Value / ACV</span>
            <span style={{ color: 'var(--color-wheat)', fontFamily: 'var(--font-display)' }}>
              ${avgTicket.toLocaleString()}
            </span>
          </div>
          <input
            type="range"
            min={200}
            max={10000}
            step={200}
            value={avgTicket}
            onChange={(e) => setAvgTicket(Number(e.target.value))}
            className={styles.rangeInput}
            aria-label="Average Customer Value Slider"
          />
        </div>

        <div className={styles.outcomeBox}>
          <div>
            <div className={styles.statLabel}>Estimated High-Intent Visits</div>
            <div className={styles.outcomeValue}>{calculatedTraffic.toLocaleString()}</div>
            <div className={styles.statNote}>Targeted algorithmic distribution</div>
          </div>
          <div>
            <div className={styles.statLabel}>Projected Qualified Deals</div>
            <div className={styles.outcomeValue}>{Math.round(calculatedQualifiedLeads * 0.22)}</div>
            <div className={styles.statNote}>Based on 3.8% CRO conversion rate</div>
          </div>
          <div>
            <div className={styles.statLabel}>Est. Pipeline Revenue</div>
            <div className={styles.outcomeValue} style={{ color: 'var(--color-wheat)' }}>
              ${calculatedPipeline.toLocaleString()}
            </div>
            <div className={styles.statNote}>Projected {calculatedEstimatedRoas}x Efficiency Factor</div>
          </div>
        </div>

        <p className={styles.disclaimer}>
          * Model projections for illustration purposes based on structured conversion parameters. Replaceable via CMS.
        </p>
      </div>
    </div>
  );
}
