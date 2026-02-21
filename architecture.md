# **OmniVerobrix — Sovereign Intelligence Core Architecture**  
**Version:** 1.0  
**Author:** Sir Robert & Copilot  
**Date:** February 21, 2026  

---

## **1. Overview**

OmniVerobrix is a modular, cockpit‑grade intelligence engine designed to:

- Ingest and normalize documents  
- Store and retrieve knowledge  
- Detect scenarios  
- Identify relevant statutes  
- Generate structured guidance  
- Produce document blueprints  
- Execute full lawful workflows  

The system is composed of **seven subsystems**, each isolated behind TypeScript interfaces (“ports”) and orchestrated by the **Integration Bus**.

---

## **2. Subsystem Summary**

| Subsystem | Purpose |
|----------|---------|
| **Scenario Router** | Detects mission type from user description |
| **Knowledge Vault** | Persistent storage of all ingested material |
| **Ingestion Engine** | Extracts text, metadata, and stores items in the vault |
| **Text Collector** | Finds, downloads, and harvests text from folders/URLs |
| **Corpus Engine** | Identifies relevant statutes and legal anchors |
| **Local LLM Engine** | Generates structured guidance and document logic |
| **Document Generator** | Produces document blueprints from guidance |
| **Integration Bus** | Orchestrates the entire pipeline |

---

## **3. Data Flow**

```
User Input
    ↓
Scenario Router
    ↓
Text Collector (optional future auto-collection)
    ↓
Ingestion Engine
    ↓
Knowledge Vault
    ↓
Corpus Engine
    ↓
Local LLM Engine
    ↓
Document Generator
    ↓
Integration Bus → Final Output
```

---

## **4. Core Types**

### **ScenarioContext**
- id  
- type  
- description  
- createdAt  

### **IngestedItem**
- id  
- originalFilename  
- sourcePath  
- mimeType  
- text  
- metadata  
- createdAt  

### **StatuteReference**
- id  
- citation  
- title  
- jurisdiction  
- summary  

### **GuidanceStep**
- id  
- order  
- title  
- description  
- relatedStatutes  

### **DocumentBlueprint**
- id  
- type  
- title  
- body  
- placeholders  

---

## **5. Subsystem Details**

### **5.1 Scenario Router**
Rule‑based classifier that maps user descriptions to scenario types.

### **5.2 Knowledge Vault**
SQLite‑backed persistent store with:

- File storage  
- Text storage  
- Metadata storage  
- Search API  

### **5.3 Ingestion Engine**
Handles:

- File copying  
- MIME detection  
- Basic text extraction  
- Vault storage  

### **5.4 Text Collector**
Handles:

- Recursive folder harvesting  
- URL downloading  
- Future: statute corpus sync  

### **5.5 Corpus Engine**
Minimal viable version:

- Pattern‑based statute detection  
- Returns structured statute references  

Future versions will include:

- Embedding search  
- Cross‑reference maps  
- Legal ontology  

### **5.6 Local LLM Engine**
Currently rule‑based:

- Generates structured guidance  
- Summarizes scenario  
- Summarizes ingested items  
- Summarizes statute detection  
- Placeholder for future reasoning  

### **5.7 Document Generator**
Produces:

- Scenario Summary Document  
- Placeholder for future filings  

### **5.8 Integration Bus**
Single orchestrator that:

1. Detects scenario  
2. Searches vault  
3. Finds statutes  
4. Generates guidance  
5. Generates documents  
6. Returns unified result  

---

## **6. Future Expansion Roadmap**

### **Phase 2 — Intelligence Enhancements**
- Integrate local LLM (Gemini, Llama, etc.)  
- Add statute summarization  
- Add workflow generation  
- Add evidence logging  

### **Phase 3 — Document Automation**
- Trust creation templates  
- Property tax exemption filings  
- County dispute letters  
- Administrative notices  
- FOIA requests  

### **Phase 4 — Corpus Intelligence**
- Automatic statute syncing  
- Cross‑reference graph  
- Legal ontology  
- Scenario‑specific rule engines  

### **Phase 5 — Cockpit Integration**
- UI dashboard  
- Evidence ledger  
- Scenario history  
- Document export  
- Multi‑agent orchestration  
