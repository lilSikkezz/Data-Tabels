async function getData(){
    const response = await fetch('tasks.json');
    const data = await response.json();
   return data;
}
async function Leaderboards(){
    const data = await getData()
    async function getAll(){
       const newData = data;
        return newData;
    }
    
    async function addPoints(id,points){
        const mapResult = data;
       const mapUpdated = mapResult.find(n=> n.id === id)
            if(mapUpdated === true){
                return {
                    ...mapUpdated,
                    points: mapUpdated.points + points
                }
            }
            else{
                return {
                    success: false,
                    message: "User not found"
                }
            }
        }
    async function deductPoints(id,points){
        const mapResult = data;
        const mapUpdated = mapResult.find(n=> n.id === id)
            if(mapUpdated === true){
                return {
                    ...mapUpdated,
                    points: mapUpdated.points >= points ? mapUpdated.points - points : 0
                }
            }
           else{
            return{
                 success: false,
                    message: "User not found"
            }
           }
        }
    async function getTop(n){
        const leadBoard =  data;
        leadBoard.sort((a,b)=> b.points - a.points);
         return leadBoard.slice(0, n);
    }
    async function getStats(){
        const newData = data;
        const reducereDate = newData.reduce((acc,n)=> {
acc.totalUsers++;
acc.totalPoints+= n.points;
return acc;
        }, {
            totalUsers:0,
            totalPoints:0,
        })
        reducereDate.averagePoints = reducereDate.totalPoints/reducereDate.totalUsers;
        return reducereDate;
    }
async function getRank(){
    const rank = data.sort((a,b)=> b.points - a.points);
    const newRank = rank.map((n,index) => {
        return{
            ...n,
            rank: index + 1
        }
    })
    return newRank;
}
   return { getAll, addPoints, deductPoints, getTop ,getStats,getRank };
}
Leaderboards().then(async leaderboard => {
    console.log("=== TOATE DATELE ===");
    const allUsers = await leaderboard.getAll();
    console.table(allUsers);

    console.log("=== DUPĂ ADD POINTS ID 2 (+10) ===");
    const afterAdd = await leaderboard.addPoints(2, 10);
    console.table(afterAdd);

    console.log("=== DUPĂ DEDUCT POINTS ID 3 (-5) ===");
    const afterDeduct = await leaderboard.deductPoints(3, 5);
    console.table(afterDeduct);

    console.log("=== TOP 3 USERI ===");
    const top3 = await leaderboard.getTop(3);
    console.table(top3);

    console.log("=== STATISTICI ===");
    const stats = await leaderboard.getStats();
    console.table(stats);

     console.log("=== RANKING ===");
    const ranking = await leaderboard.getRank();
    console.table(ranking);
});