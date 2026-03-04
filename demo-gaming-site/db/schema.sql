-- Database Schema for "Databases of Gaming" Demo
-- Designed for Google Cloud Spanner / AlloyDB for optimal gaming workloads
-- Showcases schema for player profiles, match history, real-time leaderboards, and AI NPC contexts.

-- ==========================================================
-- 1. Player Profiles
-- Stores core player data. Designed for high-throughput reads/writes.
-- ==========================================================
CREATE TABLE Players (
    PlayerId STRING(36) NOT NULL,
    Username STRING(50) NOT NULL,
    Email STRING(100) NOT NULL,
    Region STRING(20) NOT NULL,
    CreatedAt TIMESTAMP NOT NULL OPTIONS (allow_commit_timestamp=true),
    LastLogin TIMESTAMP OPTIONS (allow_commit_timestamp=true),
    AccountStatus STRING(20) DEFAULT 'ACTIVE'
) PRIMARY KEY (PlayerId);

-- Index for searching players by username
CREATE UNIQUE INDEX PlayersByUsername ON Players(Username);

-- ==========================================================
-- 2. Player Statistics & Leaderboard Data
-- Separating stats allows for frequent updates (e.g. after matches)
-- without locking the main Player profile table unnecessarily.
-- Ideal for caching with Memorystore or direct reads.
-- ==========================================================
CREATE TABLE PlayerStats (
    PlayerId STRING(36) NOT NULL,
    GameMode STRING(50) NOT NULL,
    TotalMatches INT64 DEFAULT 0,
    Wins INT64 DEFAULT 0,
    Losses INT64 DEFAULT 0,
    CurrentRating INT64 DEFAULT 1000,
    HighestRating INT64 DEFAULT 1000,
    UpdatedAt TIMESTAMP NOT NULL OPTIONS (allow_commit_timestamp=true)
) PRIMARY KEY (PlayerId, GameMode),
  INTERLEAVE IN PARENT Players ON DELETE CASCADE;

-- Index for generating global leaderboards quickly
CREATE INDEX LeaderboardByRating ON PlayerStats(GameMode, CurrentRating DESC) STORING (TotalMatches, Wins);

-- ==========================================================
-- 3. Match History
-- Stores individual match records. High write volume table.
-- ==========================================================
CREATE TABLE Matches (
    MatchId STRING(36) NOT NULL,
    GameMode STRING(50) NOT NULL,
    ServerRegion STRING(20) NOT NULL,
    StartTime TIMESTAMP NOT NULL,
    EndTime TIMESTAMP,
    Status STRING(20) DEFAULT 'IN_PROGRESS'
) PRIMARY KEY (MatchId);

-- Interleaved table to map players to matches and store performance
CREATE TABLE MatchParticipants (
    MatchId STRING(36) NOT NULL,
    PlayerId STRING(36) NOT NULL,
    TeamId STRING(20),
    Score INT64 DEFAULT 0,
    Kills INT64 DEFAULT 0,
    Deaths INT64 DEFAULT 0,
    Assists INT64 DEFAULT 0,
    IsWinner BOOL DEFAULT FALSE
) PRIMARY KEY (MatchId, PlayerId),
  INTERLEAVE IN PARENT Matches ON DELETE CASCADE;

-- Index for retrieving a player's match history efficiently
CREATE INDEX MatchHistoryByPlayer ON MatchParticipants(PlayerId, MatchId DESC);

-- ==========================================================
-- 4. AI NPC Interaction & Context
-- Uses pgvector (AlloyDB/Cloud SQL) or Vector Search integrations.
-- Stores embeddings and historical interactions so NPCs have "memory"
-- of past player encounters, powering AI-Native Gaming.
-- ==========================================================
CREATE TABLE NpcProfiles (
    NpcId STRING(36) NOT NULL,
    Name STRING(50) NOT NULL,
    Personality STRING(255) NOT NULL,
    WorldLocation STRING(50) NOT NULL,
    BaseLore TEXT
) PRIMARY KEY (NpcId);

CREATE TABLE NpcPlayerInteractions (
    InteractionId STRING(36) NOT NULL,
    NpcId STRING(36) NOT NULL,
    PlayerId STRING(36) NOT NULL,
    InteractionTime TIMESTAMP NOT NULL OPTIONS (allow_commit_timestamp=true),
    PlayerInput TEXT NOT NULL,
    NpcResponse TEXT NOT NULL,
    -- E.g. array of floats or dedicated vector type (like pgvector)
    -- depending on exact DB engine (AlloyDB supports pgvector).
    -- Represented as JSON/Array here for generic schema.
    ContextEmbedding JSON
) PRIMARY KEY (NpcId, InteractionId),
  INTERLEAVE IN PARENT NpcProfiles ON DELETE CASCADE;

-- Index to find past interactions for a specific player and NPC
CREATE INDEX InteractionsByPlayer ON NpcPlayerInteractions(PlayerId, InteractionTime DESC);

-- ==========================================================
-- 5. Game Assets & Inventory
-- Typical schema for handling player items/inventory.
-- ==========================================================
CREATE TABLE Items (
    ItemId STRING(36) NOT NULL,
    ItemName STRING(100) NOT NULL,
    ItemType STRING(50) NOT NULL,
    Rarity STRING(20) NOT NULL,
    Description TEXT
) PRIMARY KEY (ItemId);

CREATE TABLE PlayerInventory (
    PlayerId STRING(36) NOT NULL,
    ItemId STRING(36) NOT NULL,
    Quantity INT64 DEFAULT 1,
    AcquiredAt TIMESTAMP NOT NULL OPTIONS (allow_commit_timestamp=true)
) PRIMARY KEY (PlayerId, ItemId),
  INTERLEAVE IN PARENT Players ON DELETE CASCADE;
