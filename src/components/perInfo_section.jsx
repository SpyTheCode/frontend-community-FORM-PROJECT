import { useState } from 'react';
import './css/perInfo_section.css';

function PersonalInfoSection() {

    const [formData, setFormData] = useState({
        nationality: '',
        stateOfOrigin: '',
        gender: '',
        maritalStatus: '',
        address: '',
        favoriteColor: '#0000ff',
        website: ''
    });

    // Event Handler to update state whenever an input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    // Form Submission Handler
    const handleSubmit = (e) => {
        e.preventDefault(); // Prevents the page from refreshing

        // For now, it will print the collected data to the browser console.
        console.log("Form Submitted!");
        console.log("Captured Data:", formData);
    };

    // Form Reset Handler
    const handleReset = () => {
        setFormData({
            nationality: '',
            stateOfOrigin: '',
            gender: '',
            maritalStatus: '',
            address: '',
            favoriteColor: '#0000ff',
            website: ''
        });
    };

    return (
        <section className="container" id="personal">
            <div className="section3">
                <div className="pngProfile">

                    <img src="src/assets/profilePics.png" alt="profile pics" className="pp" />
                    <div className="par">
                        <h1>Personal Information</h1>
                        <p>Provide your demographic and contact details</p>
                    </div>
                </div>
                <p className="secID">Section 3 of 11</p>
            </div>

            <div className="wrapWhite">
                {/* Bind the submit handler to the form element */}
                <form onSubmit={handleSubmit} onReset={handleReset}>

                    <div className="displayGrid">
                        {/* NATIONALITY */}
                        <div className="Nationality">
                            <p className="nation">
                                <label htmlFor="nationality" className="selectNational">
                                    Nationality<span className="important">*</span>
                                </label>
                            </p>
                            <select
                                id="nationality"
                                name="nationality"
                                className="select"
                                value={formData.nationality}
                                onChange={handleChange}
                                required
                            >
                                <option value="">--Select Nationality--</option>
                                <option value="African" className="continent">African</option>
                                <option value="Nigerian" className="country">Nigerian</option>
                                <option value="Ghananian" className="country">Ghananian</option>
                                <option value="Kenyan" className="country">Kenyan</option>
                                <option value="South African" className="country">South African</option>
                                <option value="Ethiopian" className="country">Ethiopian</option>
                                <option value="Egyptian" className="country">Egyptian</option>
                                <option value="International" className="continent">International</option>
                                <option value="British" className="country">British</option>
                                <option value="American" className="country">American</option>
                                <option value="Canadian" className="country">Canadian</option>
                                <option value="German" className="country">German</option>
                                <option value="French" className="country">French</option>
                                <option value="Indian" className="country">Indian</option>
                            </select>
                        </div>

                        {/* STATE OF ORIGIN */}
                        <div className="divState">
                            <p className="nation">
                                <label htmlFor="stateOfOrigin" className="stateType">State of Origin</label>
                            </p>
                            <select
                                id="stateOfOrigin"
                                name="stateOfOrigin"
                                className="stateOfOrigin"
                                value={formData.stateOfOrigin}
                                onChange={handleChange}
                            >
                                <option value="" className="placeholder">Type or select state...</option>
                                <option value="Abia" className="state">Abia</option>
                                <option value="Adamawa" className="state">Adamawa</option>
                                <option value="Akwa Ibom" className="state">Akwa Ibom</option>
                                <option value="Anambra" className="state">Anambra</option>
                                <option value="Bauchi" className="state">Bauchi</option>
                                <option value="Bayelsa" className="state">Bayelsa</option>
                                <option value="Benue" className="state">Benue</option>
                                <option value="Borno" className="state">Borno</option>
                                <option value="Cross River" className="state">Cross River</option>
                                <option value="Delta" className="state">Delta</option>
                                <option value="Ebonyi" className="state">Ebonyi</option>
                                <option value="Edo" className="state">Edo</option>
                                <option value="Ekiti" className="state">Ekiti</option>
                                <option value="Enugu" className="state">Enugu</option>
                                <option value="FCT Abuja" className="state">FCT Abuja</option>
                                <option value="Gombe" className="state">Gombe</option>
                            </select>
                        </div>
                    </div>

                    <div className="genderMarital">
                        {/* GENDER */}
                        <div className="gSpace">
                            <label className="gender">Gender<span className="important">*</span></label>
                            <div className="divGender">
                                <label htmlFor="Male" className="labelGender">
                                    <input id="Male" name="gender" value="Male" type="radio" checked={formData.gender === 'Male'} onChange={handleChange} required />
                                    Male
                                </label>
                                <label htmlFor="Female" className="labelGender">
                                    <input id="Female" name="gender" value="Female" type="radio" checked={formData.gender === 'Female'} onChange={handleChange} required />
                                    Female
                                </label>
                                <label htmlFor="PreferNotToSay" className="labelGender">
                                    <input id="PreferNotToSay" name="gender" value="Prefer not to say" type="radio" checked={formData.gender === 'Prefer not to say'} onChange={handleChange} required />
                                    Prefer not to say
                                </label>
                            </div>
                        </div>

                        {/* MARITAL STATUS */}
                        <div className="gSpace">
                            <label className="marital">Marital status</label>
                            <div className="maritalStatus">
                                <label htmlFor="Single" className="labelMaritalStatus">
                                    <input id="Single" name="maritalStatus" value="Single" type="radio" checked={formData.maritalStatus === 'Single'} onChange={handleChange} />
                                    Single
                                </label>
                                <label htmlFor="Married" className="labelMaritalStatus">
                                    <input id="Married" name="maritalStatus" value="Married" type="radio" checked={formData.maritalStatus === 'Married'} onChange={handleChange} />
                                    Married
                                </label>
                                <label htmlFor="Divorced" className="labelMaritalStatus">
                                    <input id="Divorced" name="maritalStatus" value="Divorced" type="radio" checked={formData.maritalStatus === 'Divorced'} onChange={handleChange} />
                                    Divorced
                                </label>
                                <label htmlFor="Widowed" className="labelMaritalStatus">
                                    <input id="Widowed" name="maritalStatus" value="Widowed" type="radio" checked={formData.maritalStatus === 'Widowed'} onChange={handleChange} />
                                    Widowed
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* ADDRESS */}
                    <div className="rAddress gSpace">
                        <label htmlFor="address" className="address">Residential Address</label>
                        <input
                            id="address"
                            name="address"
                            className="inputAddress"
                            type="text"
                            placeholder="Street, City, State, Country"
                            value={formData.address}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="displayGrid">
                        {/* COLOR PICKER */}
                        <div className="fColor gSpace">
                            <label htmlFor="favoriteColor" className="FC">Favorite Color</label>
                            <p className="space">
                                <input
                                    id="favoriteColor"
                                    name="favoriteColor"
                                    className="color"
                                    type="color"
                                    value={formData.favoriteColor}
                                    onChange={handleChange}
                                />
                                <span className="pick">Click to pick your color</span>
                            </p>
                        </div>

                        {/* WEBSITE */}
                        <div className="wAddress gSpace">
                            <label htmlFor="website" className="website">Personal website</label>
                            <input
                                id="website"
                                name="website"
                                className="webAddress"
                                type="url"
                                placeholder="https://yourwebsite.com"
                                value={formData.website}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <hr />
                    {/* Buttons trigger the onSubmit and onReset form events */}
                    <button type="submit" className="save padding">Save & Continue</button>
                    <button type="reset" className="reset padding">Reset</button>
                </form>
            </div>
        </section>
    );
}

export default PersonalInfoSection;