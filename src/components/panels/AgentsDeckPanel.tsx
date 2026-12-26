import React from 'react';
import { AgentStatus, LanShareState } from '../../types';
import { RefreshIcon, SmartphoneIcon, TerminalIcon } from '../Icons';

interface Props {
  agents: AgentStatus[];
  lan: LanShareState;
  onStartDeck: () => void;
  onStopDeck: () => void;
  onApprovePhone: () => void;
  onDisconnectPhone: () => void;
  onRefreshAgents: () => void;
}

const MONITORED = 'Claude Code, Codex, OpenCode, Gemini CLI, Aider, Hermes';

export const AgentsDeckPanel: React.FC<Props> = ({
  agents,
  lan,
  onStartDeck,
  onStopDeck,
  onApprovePhone,
  onDisconnectPhone,
  onRefreshAgents,
}) => {
  return (
    <div className="zen-panel zen-agents">
      <div className="zen-agent-head" title={MONITORED}>
        {agents.length === 0 ? (
          <div className="zen-agent-stat">
            <TerminalIcon size={14} />
            <span>Standby</span>
          </div>
        ) : (
          <div className="zen-agent-items">
            {agents.slice(0, 2).map((a) => (
              <div key={a.id} className="zen-agent-stat">
                <span className={`agent-dot ${a.status}`} />
                <strong>{a.name}</strong>
                <span className="zen-sub">{a.status}</span>
              </div>
            ))}
          </div>
        )}
        <button
          type="button"
          className="zen-icon-ghost sm"
          aria-label="Refresh agents"
          title={`Scan ${MONITORED}`}
          onClick={onRefreshAgents}
        >
          <RefreshIcon size={11} />
        </button>
      </div>

      <div className="zen-hair" />

      <div className="zen-deck">
        {!lan.running ? (
          <>
            <div className="zen-agent-stat">
              <SmartphoneIcon size={14} />
              <span>PC Deck</span>
            </div>
            <button type="button" className="zen-cta solid sm" onClick={onStartDeck}>
              Start
            </button>
          </>
        ) : (
          <div className="zen-qr">
            {lan.deckQrSvg && (
              <div className="qr-box mini" dangerouslySetInnerHTML={{ __html: lan.deckQrSvg }} />
            )}
            <div className="zen-qr-copy">
              {lan.pendingDevice ? (
                <div className="zen-mini-acts">
                  <strong>{lan.pendingDevice}</strong>
                  <button type="button" className="zen-text-btn bright" onClick={onApprovePhone}>
                    Allow
                  </button>
                  <button type="button" className="zen-text-btn" onClick={onDisconnectPhone}>
                    Deny
                  </button>
                </div>
              ) : lan.pairedDevice ? (
                <div className="zen-mini-acts">
                  <span>{lan.pairedDevice}</span>
                  <button type="button" className="zen-text-btn" onClick={onDisconnectPhone}>
                    Unpair
                  </button>
                </div>
              ) : (
                <code className="qr-url">{lan.deckUrl}</code>
              )}
            </div>
            <button type="button" className="zen-text-btn" onClick={onStopDeck}>
              Stop
            </button>
          </div>
        )}
      </div>
      {lan.error && <span className="panel-error">{lan.error}</span>}
    </div>
  );
};
