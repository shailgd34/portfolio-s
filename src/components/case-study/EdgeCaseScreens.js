'use client';

import React, { useState } from 'react';
import {
  AlertCircle,
  Clock,
  Ban,
  SearchX,
  RefreshCw,
  Truck,
  Check,
} from 'lucide-react';

function MiniBrowserBar({ path }) {
  return (
    <div className="ec-bar">
      <div className="ec-dots" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <span className="ec-url">freshartclub.com{path}</span>
    </div>
  );
}

export function EdgeCaseMockup({ kind }) {
  const [subCount, setSubCount] = useState('2 Artworks');

  return (
    <div className="ec-frame">
      {kind === 'payment-failed' && (
        <>
          <MiniBrowserBar path="/checkout/payment" />
          <div className="ec-body">
            <div className="ec-alert is-error">
              <AlertCircle size={16} />
              <div>
                <strong>Payment failed — card declined</strong>
                <span>No amount was charged. Check card details or try another method.</span>
              </div>
            </div>

            <div className="ec-summary-row">
              <span>Ornamental Goblet Poster</span>
              <strong>$120.00</strong>
            </div>

            <div className="ec-actions">
              <span className="ec-btn is-primary">Retry payment</span>
              <span className="ec-btn is-outline">Use another card</span>
            </div>
          </div>
        </>
      )}

      {kind === 'approval-pending' && (
        <>
          <MiniBrowserBar path="/artist/status" />
          <div className="ec-body">
            <span className="ec-badge is-pending">Pending Approval</span>
            <div className="ec-title-block">
              <Clock size={18} className="ec-title-icon" />
              <div>
                <strong>Account under review</strong>
                <span>Admin is reviewing your artist portfolio before publishing goes live.</span>
              </div>
            </div>

            <div className="ec-steps">
              <span className="is-done"><Check size={12} /> Registered</span>
              <span className="is-done"><Check size={12} /> Works uploaded</span>
              <span className="is-wait">Admin review</span>
            </div>
          </div>
        </>
      )}

      {kind === 'artwork-unavailable' && (
        <>
          <MiniBrowserBar path="/artwork/vibrant-04" />
          <div className="ec-body">
            <div className="ec-art-row">
              <div className="ec-art-thumb">
                <Ban size={18} />
              </div>
              <div className="ec-art-info">
                <span className="ec-badge is-unavailable">Not Available</span>
                <strong>Vibrant Artwork</strong>
                <span>Already in an active rental plan or purchased.</span>
              </div>
            </div>

            <div className="ec-actions">
              <span className="ec-btn is-disabled">Unavailable for cart</span>
              <span className="ec-btn is-outline">View similar art</span>
            </div>
          </div>
        </>
      )}

      {kind === 'empty-search' && (
        <>
          <MiniBrowserBar path="/explore" />
          <div className="ec-body is-centered">
            <div className="ec-filter-pills">
              <span>Color: Teal</span>
              <span>Mood: Calm</span>
              <span>Size: L</span>
            </div>

            <SearchX size={24} className="ec-empty-ico" />
            <strong>No artworks match these filters</strong>
            <span className="ec-sub">Reset a filter or browse full visual catalogue.</span>

            <div className="ec-actions">
              <span className="ec-btn is-primary">Reset filters</span>
              <span className="ec-btn is-outline">Surprise me!</span>
            </div>
          </div>
        </>
      )}

      {kind === 'subscription-change' && (
        <>
          <MiniBrowserBar path="/subscribe/manage" />
          <div className="ec-body">
            <div className="ec-sub-switch">
              {['1 Artworks', '2 Artworks', '3 Artworks'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={subCount === opt ? 'is-on' : ''}
                  onClick={() => setSubCount(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>

            <div className="ec-summary-row">
              <div>
                <strong>Plan Aisthetes ({subCount})</strong>
                <span className="ec-mini-note">Swap artwork or adjust plan count</span>
              </div>
              <span className="ec-badge is-sub">Active</span>
            </div>

            <div className="ec-actions">
              <span className="ec-btn is-primary">
                <RefreshCw size={12} /> Swap artwork
              </span>
              <span className="ec-btn is-outline">Update plan</span>
            </div>
          </div>
        </>
      )}

      {kind === 'delivery-updates' && (
        <>
          <MiniBrowserBar path="/orders/302012" />
          <div className="ec-body">
            <div className="ec-summary-row">
              <div>
                <strong>Order #302012</strong>
                <span className="ec-mini-note">Synced via 3rd-Party Shipping API</span>
              </div>
              <span className="ec-badge is-live">In Transit</span>
            </div>

            <div className="ec-track-list">
              <div className="ec-track-item is-done">
                <Check size={12} /> <span>Payment verified</span>
              </div>
              <div className="ec-track-item is-done">
                <Check size={12} /> <span>Artwork packed &amp; handed to courier</span>
              </div>
              <div className="ec-track-item is-active">
                <Truck size={12} /> <span>Out for delivery · Tracking active</span>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
