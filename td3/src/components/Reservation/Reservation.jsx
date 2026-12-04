import { useState } from "react";
import styles from './Reservation.module.css'

function Reservation(){
    const[nom,setNom]=useState("");
    const[email,setEmail]=useState("");
    const[telephone,setTelephone]=useState("");
    const[destination,setDestination]=useState("");
    const[dateDepart,setDateDepart]=useState("");
    const[erreurs,setErreurs]=useState({});
    const [showPopup,setShowPopup]=useState(false);

    function effacerErreur(champ){
        setErreurs(prev => {
            const newErreurs = {...prev};
            delete newErreurs[champ];
            return newErreurs;
        });
    }

    function handleSubmit(e){
        e.preventDefault();
        let newErreurs = {};

        // Validation nom
        if(nom.trim() === ""){
            newErreurs.nom = "Le nom est requis";
        }

        // Validation email
        if(email.trim() === ""){
            newErreurs.email = "L'email est requis";
        } else if(!/\S+@\S+\.\S+/.test(email)){
            newErreurs.email = "Email invalide";
        }

        // Validation téléphone
        if(telephone.trim() === ""){
            newErreurs.telephone = "Le téléphone est requis";
        } else if(!/^[0-9]{10}$/.test(telephone.replace(/\s/g, ''))){
            newErreurs.telephone = "Numéro de téléphone invalide";
        }

        // Validation destination
        if(destination.trim() === ""){
            newErreurs.destination = "Veuillez choisir une destination";
        }

        // Validation date
        if(dateDepart === ""){
            newErreurs.dateDepart = "La date de départ est requise";
        }

        if(Object.keys(newErreurs).length === 0){
            setShowPopup(true);
            console.log("Réservation:", {nom, email, telephone, destination, dateDepart});
            // Réinitialiser le formulaire
            setNom("");
            setEmail("");
            setTelephone("");
            setDestination("");
            setDateDepart("");
        } else {
            setErreurs(newErreurs);
        }
    }

    function fermerPopup(){
        setShowPopup(false);
    }

return(
    <section className={styles.container}>
        <h2>Réserver votre voyage</h2>
        <form onSubmit={handleSubmit} noValidate>
            <div className={styles.formGroup}>
              <label>Nom et prénom : </label>
              <input 
                type="text"
                className={erreurs.nom ? styles.inputError : ""}
                value={nom}
                onChange={(e)=> {setNom(e.target.value); effacerErreur("nom");}}
                placeholder="Votre nom et prénom"/>
              {erreurs.nom && (
                 <span className={styles.errorMessage}>
                     {erreurs.nom}</span>)}
            </div>

            <div className={styles.formGroup}>
              <label>Email : </label>
              <input 
                type="email"
                className={erreurs.email ? styles.inputError : ""}
                value={email}
                onChange={(e)=> {setEmail(e.target.value); effacerErreur("email");}}
                placeholder="votre.email@exemple.com"/>
              {erreurs.email && (
                 <span className={styles.errorMessage}>
                     {erreurs.email}</span>)}
            </div>

            <div className={styles.formGroup}>
              <label>Téléphone : </label>
              <input 
                type="tel"
                className={erreurs.telephone ? styles.inputError : ""}
                value={telephone}
                onChange={(e)=> {setTelephone(e.target.value); effacerErreur("telephone");}}
                placeholder="0612345678"/>
              {erreurs.telephone && (
                 <span className={styles.errorMessage}>
                     {erreurs.telephone}</span>)}
            </div>

            <div className={styles.formGroup}>
              <label>Destination : </label>
              <select 
                className={erreurs.destination ? styles.inputError : ""}
                value={destination}
                onChange={(e)=> {setDestination(e.target.value); effacerErreur("destination");}}>
                <option value="">Choisissez une destination</option>
                <option value="paris">Paris</option>
                <option value="tokyo">Tokyo</option>
                <option value="new-york">New York</option>
                <option value="dubai">Dubai</option>
                <option value="rome">Rome</option>
              </select>
              {erreurs.destination && (
                 <span className={styles.errorMessage}>
                     {erreurs.destination}</span>)}
            </div>

            <div className={styles.formGroup}>
              <label>Date de départ : </label>
              <input 
                type="date"
                className={erreurs.dateDepart ? styles.inputError : ""}
                value={dateDepart}
                onChange={(e)=> {setDateDepart(e.target.value); effacerErreur("dateDepart");}}/>
              {erreurs.dateDepart && (
                 <span className={styles.errorMessage}>
                     {erreurs.dateDepart}</span>)}
            </div>

            <button type="submit" className={styles.submitButton}>
                Réserver maintenant
            </button>
        </form>

        {showPopup && (
            <div className={styles.popup}>
                <div className={styles.popupContent}>
                    <h3>Réservation confirmée !</h3>
                    <p>Merci {nom}, votre réservation a été enregistrée avec succès.</p>
                    <button onClick={fermerPopup} className={styles.closeButton}>Fermer</button>
                </div>
            </div>
        )}

    </section>
)}
export default Reservation;
