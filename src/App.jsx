import React, { Component } from 'react';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      companies: [
        {
          id: 'fb',
          name: 'Facebook',
          symbol: 'FB',
          sector: 'Internet Software and Services',
          hq: 'Menlo Park, California',
          brandColor: '#1877F2',
          logoText: 'facebook'
        },
        {
          id: 'goog',
          name: 'Google',
          symbol: 'GOOGL',
          sector: 'Internet Software and Services',
          hq: 'Mountain View, California',
          brandColor: '#4285F4',
          logoText: 'google'
        },
        {
          id: 'aapl',
          name: 'Apple',
          symbol: 'AAPL',
          sector: 'Consumer Electronics',
          hq: 'Cupertino, California',
          brandColor: '#000000',
          logoText: 'apple'
        },
        {
          id: 'msft',
          name: 'Microsoft',
          symbol: 'MSFT',
          sector: 'Software & Services',
          hq: 'Redmond, Washington',
          brandColor: '#F25022',
          logoText: 'microsoft'
        }
      ],
      activeIndex: 0,
      isEditing: false,
      editName: '',
      editSymbol: '',
      editSector: '',
      editHq: ''
    };
  }

  componentDidMount() {
    this.resetEditForm();
  }

  resetEditForm = () => {
    const activeCompany = this.state.companies[this.state.activeIndex];
    this.setState({
      editName: activeCompany.name,
      editSymbol: activeCompany.symbol,
      editSector: activeCompany.sector,
      editHq: activeCompany.hq
    });
  }

  handleCompanyChange = (index) => {
    this.setState({ activeIndex: index, isEditing: false }, () => {
      this.resetEditForm();
    });
  }

  handleEditClick = () => {
    const activeCompany = this.state.companies[this.state.activeIndex];
    this.setState({
      isEditing: true,
      editName: activeCompany.name,
      editSymbol: activeCompany.symbol,
      editSector: activeCompany.sector,
      editHq: activeCompany.hq
    });
  }

  handleCancelClick = () => {
    this.setState({ isEditing: false });
    this.resetEditForm();
  }

  handleInputChange = (e) => {
    const { name, value } = e.target;
    this.setState({ [name]: value });
  }

  handleSaveClick = (e) => {
    e.preventDefault();
    const { companies, activeIndex, editName, editSymbol, editSector, editHq } = this.state;
    
    // Simple validation
    if (!editName.trim() || !editSymbol.trim() || !editSector.trim() || !editHq.trim()) {
      alert('Please fill out all fields.');
      return;
    }

    const updatedCompanies = [...companies];
    updatedCompanies[activeIndex] = {
      ...updatedCompanies[activeIndex],
      name: editName.trim(),
      symbol: editSymbol.trim().toUpperCase(),
      sector: editSector.trim(),
      hq: editHq.trim()
    };

    this.setState({
      companies: updatedCompanies,
      isEditing: false
    });
  }

  render() {
    const { companies, activeIndex, isEditing, editName, editSymbol, editSector, editHq } = this.state;
    const activeCompany = companies[activeIndex];

    return (
      <div className="app-container">
        {/* Banner Section matching the user's exercise screenshot */}
        <header className="banner">
          <div className="banner-content">
            <h1>React Tutorial</h1>
            <p className="subtitle">Defining a component using JSX (class version)</p>
          </div>
        </header>

        <main className="content-container">
          {/* Quick Select Tabs */}
          <div className="tabs-container">
            <span className="tabs-label">Choose Company:</span>
            <div className="tabs-list">
              {companies.map((company, index) => (
                <button
                  key={company.id}
                  className={`tab-btn ${index === activeIndex ? 'active' : ''}`}
                  onClick={() => this.handleCompanyChange(index)}
                  style={{
                    '--hover-color': company.brandColor,
                    borderColor: index === activeIndex ? company.brandColor : 'transparent'
                  }}
                >
                  <span 
                    className="tab-dot" 
                    style={{ backgroundColor: company.brandColor }}
                  />
                  {company.name}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Company Card */}
          <div className="card-outer">
            <div className={`company-card ${isEditing ? 'editing' : ''}`}>
              
              {/* Logo Column */}
              <div className="logo-col">
                <div 
                  className="brand-logo" 
                  style={{ backgroundColor: activeCompany.brandColor }}
                >
                  <span className="logo-text">{activeCompany.logoText}</span>
                </div>
              </div>

              {/* Information Column (Display vs Edit Mode) */}
              <div className="info-col">
                {isEditing ? (
                  <form onSubmit={this.handleSaveClick} className="edit-form">
                    <div className="form-group">
                      <label htmlFor="editName">Company Name</label>
                      <input
                        type="text"
                        id="editName"
                        name="editName"
                        value={editName}
                        onChange={this.handleInputChange}
                        required
                        placeholder="e.g. Facebook"
                      />
                    </div>
                    
                    <div className="form-row">
                      <div className="form-group small">
                        <label htmlFor="editSymbol">Symbol</label>
                        <input
                          type="text"
                          id="editSymbol"
                          name="editSymbol"
                          value={editSymbol}
                          onChange={this.handleInputChange}
                          required
                          placeholder="e.g. FB"
                        />
                      </div>
                      
                      <div className="form-group">
                        <label htmlFor="editSector">Sector</label>
                        <input
                          type="text"
                          id="editSector"
                          name="editSector"
                          value={editSector}
                          onChange={this.handleInputChange}
                          required
                          placeholder="e.g. Internet Software and Services"
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="editHq">HQ Location</label>
                      <input
                        type="text"
                        id="editHq"
                        name="editHq"
                        value={editHq}
                        onChange={this.handleInputChange}
                        required
                        placeholder="e.g. Menlo Park, California"
                      />
                    </div>

                    <div className="form-actions">
                      <button type="submit" className="btn btn-save">Save Changes</button>
                      <button 
                        type="button" 
                        className="btn btn-cancel" 
                        onClick={this.handleCancelClick}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="details-view">
                    <h2 className="company-title">{activeCompany.name}</h2>
                    <ul className="details-list">
                      <li>
                        <strong className="detail-label">Symbol:</strong> 
                        <span className="detail-value">{activeCompany.symbol}</span>
                      </li>
                      <li>
                        <strong className="detail-label">Sector:</strong> 
                        <span className="detail-value">{activeCompany.sector}</span>
                      </li>
                      <li>
                        <strong className="detail-label">HQ:</strong> 
                        <span className="detail-value">{activeCompany.hq}</span>
                      </li>
                    </ul>
                  </div>
                )}
              </div>

              {/* Action Column */}
              {!isEditing && (
                <div className="action-col">
                  <button 
                    className="btn btn-edit" 
                    onClick={this.handleEditClick}
                    style={{ backgroundColor: activeCompany.brandColor }}
                  >
                    Edit
                  </button>
                </div>
              )}
            </div>
          </div>
        </main>
        
        <footer className="footer-credits">
          <p>Lab 11a — Finished Exercise 11a.1</p>
        </footer>
      </div>
    );
  }
}

export default App;
